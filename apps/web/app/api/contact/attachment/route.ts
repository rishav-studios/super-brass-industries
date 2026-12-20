import {
    CONTACT_ATTACHMENTS_BUCKET,
    RATE_LIMITS,
    getClientIp,
    hashIp,
    looksLikeBot,
    newAttachmentPath,
    withinRateLimit,
} from "@/lib/contact/server";
import { attachmentUploadRequestSchema, spamTrapSchema } from "@/lib/schemas/contact.schema";
import { createAdminSupabaseClient } from "@super/supabase/admin";
import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/contact/attachment
 * Returns a one-time signed URL the browser uses to upload a drawing straight
 * to the private Supabase bucket (valid for 2 hours, single path).
 */
export async function POST(req: NextRequest) {
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
    }

    const parsed = attachmentUploadRequestSchema.extend(spamTrapSchema.shape).safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            { success: false, message: parsed.error.issues[0]?.message ?? "Invalid file." },
            { status: 400 }
        );
    }

    if (looksLikeBot(parsed.data)) {
        return NextResponse.json({ success: false, message: "Upload rejected." }, { status: 400 });
    }

    try {
        const supabase = createAdminSupabaseClient();
        const allowed = await withinRateLimit(
            supabase,
            `contact-upload:${hashIp(getClientIp(req))}`,
            RATE_LIMITS.upload
        );
        if (!allowed) {
            return NextResponse.json(
                { success: false, message: "Too many uploads. Please try again later or email us directly." },
                { status: 429 }
            );
        }

        const path = newAttachmentPath(parsed.data.name);
        const { data, error } = await supabase.storage
            .from(CONTACT_ATTACHMENTS_BUCKET)
            .createSignedUploadUrl(path);

        if (error || !data) throw error ?? new Error("No signed URL returned");

        return NextResponse.json({ success: true, path: data.path, token: data.token });
    } catch (error) {
        console.error("[Contact attachment] could not create upload URL", error);
        return NextResponse.json(
            { success: false, message: "Could not prepare the file upload. Please try again." },
            { status: 500 }
        );
    }
}
