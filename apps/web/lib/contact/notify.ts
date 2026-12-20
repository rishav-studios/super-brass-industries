import type { Tables } from "@super/supabase/types";
import { Resend } from "resend";

type ContactRequest = Tables<"contact_requests">;

const DEFAULT_RECIPIENT = "info@superbrassindustries.com";
const BRAND = "#1a2845";

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const formatBytes = (bytes: number) =>
    bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

/** Link to this request in apps/admin, if the admin URL is configured. */
export function adminRequestUrl(id: string): string | null {
    const base = process.env.ADMIN_PANEL_URL?.replace(/\/+$/, "");
    return base ? `${base}/contact-requests/${id}` : null;
}

function buildEmail(request: ContactRequest) {
    const adminUrl = adminRequestUrl(request.id);
    const submitted = new Date(request.created_at).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
    });
    const attachment = request.attachment_name
        ? `${request.attachment_name} (${formatBytes(request.attachment_size ?? 0)}) — open the request in the admin panel to download it`
        : "None";

    const rows: [string, string][] = [
        ["Reference", request.reference_id],
        ["Name", request.name],
        ["Company", request.company_name || "—"],
        ["Email", request.email],
        ["Phone", request.phone],
        ["Subject", request.subject],
        ["Attachment", attachment],
        ["Submitted", `${submitted} IST`],
        ["Language", request.locale || "—"],
    ];

    const subject = `New enquiry ${request.reference_id}: ${request.subject} — ${request.name}`;

    const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e5e7eb;">
        <tr><td style="background:${BRAND};padding:20px 24px;">
          <div style="color:#cbd5e1;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Super Brass Industries · Website</div>
          <div style="color:#ffffff;font-size:20px;font-weight:bold;margin-top:6px;">New contact request</div>
        </td></tr>
        <tr><td style="padding:24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
            ${rows
                .map(
                    ([label, value]) => `<tr>
              <td style="padding:8px 12px 8px 0;color:#6b7280;width:110px;vertical-align:top;border-bottom:1px solid #f1f5f9;">${label}</td>
              <td style="padding:8px 0;font-weight:bold;vertical-align:top;border-bottom:1px solid #f1f5f9;word-break:break-word;">${escapeHtml(value)}</td>
            </tr>`
                )
                .join("")}
          </table>
          <div style="margin-top:20px;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Message</div>
          <div style="margin-top:8px;padding:14px;background:#f8f9fc;border-left:3px solid ${BRAND};font-size:14px;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${escapeHtml(request.message)}</div>
          ${
              adminUrl
                  ? `<div style="margin-top:24px;"><a href="${escapeHtml(adminUrl)}" style="display:inline-block;background:${BRAND};color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:12px 20px;border-radius:6px;">Open in admin panel</a></div>`
                  : ""
          }
          <div style="margin-top:20px;font-size:12px;color:#9ca3af;">Reply to this email to answer ${escapeHtml(request.name)} directly.</div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

    const text = [
        "New contact request — Super Brass Industries website",
        "",
        ...rows.map(([label, value]) => `${label}: ${value}`),
        "",
        "Message:",
        request.message,
        "",
        adminUrl ? `Open in admin panel: ${adminUrl}` : "",
        `Reply to this email to answer ${request.name} directly.`,
    ].join("\n");

    return { subject, html, text };
}

/**
 * Emails the owner about a new request. Never throws: returns an error message
 * instead, so a mail problem can't lose a customer's submission.
 */
export async function notifyOwner(request: ContactRequest): Promise<{ ok: true } | { ok: false; error: string }> {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) {
        return { ok: false, error: "RESEND_API_KEY or RESEND_FROM_EMAIL is not configured" };
    }

    const to = (process.env.CONTACT_NOTIFICATION_EMAIL || DEFAULT_RECIPIENT)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

    try {
        const { subject, html, text } = buildEmail(request);
        const { error } = await new Resend(apiKey).emails.send(
            { from, to, subject, html, text, replyTo: request.email },
            // Resend de-duplicates retries with the same key for 24 hours.
            { idempotencyKey: `contact-request/${request.id}` }
        );
        return error ? { ok: false, error: `${error.name}: ${error.message}` } : { ok: true };
    } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
}
