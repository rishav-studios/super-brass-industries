import type { createAdminSupabaseClient } from "@super/supabase/admin";
import { createHash, randomUUID } from "node:crypto";
import type { NextRequest } from "next/server";

type AdminClient = ReturnType<typeof createAdminSupabaseClient>;

export const CONTACT_ATTACHMENTS_BUCKET = "contact-attachments";

/** Requests allowed per IP, per rolling hour. */
export const RATE_LIMITS = {
    submit: { max: 5, windowSeconds: 60 * 60 },
    upload: { max: 10, windowSeconds: 60 * 60 },
} as const;

/** A human needs at least this long to fill the form in. */
const MIN_FILL_TIME_MS = 3_000;

// ─── Client identity ────────────────────────────────────────────────────────

export function getClientIp(req: NextRequest): string {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0]!.trim();
    return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Salted hash, so raw IP addresses are never stored. */
export function hashIp(ip: string): string {
    const salt = process.env.IP_HASH_SALT || process.env.SUPABASE_SECRET_KEY || "";
    return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

// ─── Spam protection ────────────────────────────────────────────────────────

/**
 * True when the submission tripped a bot trap: the hidden honeypot field was
 * filled in, or the form was posted faster than a person could type it.
 */
export function looksLikeBot(trap: { website?: string; started_at?: number }): boolean {
    if (trap.website && trap.website.trim() !== "") return true;
    if (!trap.started_at) return true;
    const elapsed = Date.now() - trap.started_at;
    return elapsed < MIN_FILL_TIME_MS;
}

/**
 * Records a hit and reports whether the caller is still within the limit.
 * Fails open (allows the request) if the check itself errors, so a database
 * hiccup never blocks a genuine customer.
 */
export async function withinRateLimit(
    supabase: AdminClient,
    key: string,
    limit: { max: number; windowSeconds: number }
): Promise<boolean> {
    const { data, error } = await supabase.rpc("hit_rate_limit", {
        p_key: key,
        p_max: limit.max,
        p_window: `${limit.windowSeconds} seconds`,
    });
    if (error) {
        console.error("[rate-limit] check failed, allowing request", error.message);
        return true;
    }
    return data !== false;
}

// ─── References & storage ───────────────────────────────────────────────────

export function generateReferenceId(): string {
    const random = Math.floor(100 + Math.random() * 900);
    return `SBI-${Date.now().toString(36).toUpperCase()}-${random}`;
}

/** Keeps the extension, strips anything unsafe for a storage key. */
export function sanitizeFileName(name: string): string {
    const dot = name.lastIndexOf(".");
    const ext = dot > 0 ? name.slice(dot).toLowerCase().replace(/[^a-z0-9.]/g, "") : "";
    const base = (dot > 0 ? name.slice(0, dot) : name)
        .normalize("NFKD")
        .replace(/[^A-Za-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 100);
    return `${base || "attachment"}${ext}`;
}

export function newAttachmentPath(fileName: string): string {
    return `uploads/${randomUUID()}/${sanitizeFileName(fileName)}`;
}

/** Size of an uploaded object, or null if it does not exist. */
export async function getUploadedFileSize(supabase: AdminClient, path: string): Promise<number | null> {
    const { data, error } = await supabase.storage.from(CONTACT_ATTACHMENTS_BUCKET).info(path);
    if (error || !data) return null;
    return typeof data.size === "number" ? data.size : null;
}
