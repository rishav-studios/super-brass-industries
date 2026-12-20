import { notifyOwner } from "@/lib/contact/notify";
import {
  RATE_LIMITS,
  generateReferenceId,
  getClientIp,
  getUploadedFileSize,
  hashIp,
  looksLikeBot,
  withinRateLimit,
} from "@/lib/contact/server";
import { MAX_FILE_SIZE, contactSubmissionSchema } from "@/lib/schemas/contact.schema";
import { createAdminSupabaseClient } from "@super/supabase/admin";
import type { TablesInsert } from "@super/supabase/types";
import { NextRequest, NextResponse } from "next/server";

const SUCCESS_MESSAGE =
  "Your inquiry has been successfully received. Our engineering and sales team will review your specifications and respond within 24 hours.";

const fail = (message: string, status: number, extra: Record<string, unknown> = {}) =>
  NextResponse.json({ success: false, message, ...extra }, { status });

/**
 * POST /api/contact  (JSON)
 * Validates the enquiry, filters spam, stores it in Supabase and emails the
 * owner. Drawings are uploaded beforehand via /api/contact/attachment.
 */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return fail("Please check the highlighted fields.", 400, {
      errors: parsed.error.flatten().fieldErrors,
    });
  }
  const data = parsed.data;

  // Bots get a normal-looking success so they don't learn to adapt,
  // but nothing is stored and no email goes out.
  if (looksLikeBot(data)) {
    console.warn("[Contact] spam trap triggered, submission dropped");
    return NextResponse.json({ success: true, referenceId: generateReferenceId(), message: SUCCESS_MESSAGE });
  }

  try {
    const supabase = createAdminSupabaseClient();
    const ipHash = hashIp(getClientIp(req));

    if (!(await withinRateLimit(supabase, `contact-submit:${ipHash}`, RATE_LIMITS.submit))) {
      return fail(
        "You have sent several enquiries in a short time. Please try again later or email info@superbrassindustries.com.",
        429
      );
    }

    // Trust the bucket, not the browser, for the attachment's existence and size.
    let attachmentSize: number | null = null;
    if (data.attachment) {
      attachmentSize = await getUploadedFileSize(supabase, data.attachment.path);
      if (attachmentSize === null || attachmentSize > MAX_FILE_SIZE) {
        return fail("The attached file could not be found. Please attach it again.", 400);
      }
    }

    const row: Omit<TablesInsert<"contact_requests">, "reference_id"> = {
      name: data.name.trim(),
      email: data.email,
      phone: data.contact.trim(),
      company_name: data.company_name?.trim() || null,
      subject: data.subject.trim(),
      message: data.message.trim(),
      attachment_path: data.attachment?.path ?? null,
      attachment_name: data.attachment?.name ?? null,
      attachment_size: attachmentSize,
      attachment_type: data.attachment?.type || null,
      locale: data.locale ?? null,
      source_page: data.source_page ?? null,
      ip_hash: ipHash,
      user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
    };

    // Reference IDs are random; retry on the (very unlikely) collision.
    let inserted = null;
    for (let attempt = 0; attempt < 3 && !inserted; attempt++) {
      const { data: saved, error } = await supabase
        .from("contact_requests")
        .insert({ ...row, reference_id: generateReferenceId() })
        .select()
        .single();

      if (!error) inserted = saved;
      else if (!(error.code === "23505" && error.message.includes("reference_id"))) throw error;
    }
    if (!inserted) throw new Error("Could not generate a unique reference ID");

    // Email the owner; a mail failure is recorded but never loses the enquiry.
    const notification = await notifyOwner(inserted);
    const { error: updateError } = await supabase
      .from("contact_requests")
      .update(
        notification.ok
          ? { notified_at: new Date().toISOString(), notify_error: null }
          : { notify_error: notification.error.slice(0, 500) }
      )
      .eq("id", inserted.id);

    if (!notification.ok) console.error("[Contact] owner email failed", notification.error);
    if (updateError) console.error("[Contact] could not record email status", updateError.message);

    return NextResponse.json({ success: true, referenceId: inserted.reference_id, message: SUCCESS_MESSAGE });
  } catch (error) {
    console.error("[Contact API Error]", error);
    return fail(
      "An unexpected error occurred while processing your request. Please try again or contact us directly via email.",
      500
    );
  }
}
