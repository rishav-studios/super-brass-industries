import { z } from "zod";

/*
 * Contact requests (website enquiries / RFQs).
 * Mirrors public.contact_requests in supabase/migrations — keep in sync.
 */

export const contactRequestStatuses = [
    "new",
    "in_review",
    "awaiting_client",
    "quote_sent",
    "negotiating",
    "won",
    "lost",
    "rejected",
    "spam",
] as const;

export const contactRequestStatusSchema = z.enum(contactRequestStatuses);
export type ContactRequestStatus = z.infer<typeof contactRequestStatusSchema>;

/** Display metadata for the admin panel. `open` = still needs work. */
export const CONTACT_REQUEST_STATUS_META: Record<
    ContactRequestStatus,
    { label: string; description: string; open: boolean }
> = {
    new: { label: "New", description: "Just arrived, nobody has looked yet", open: true },
    in_review: { label: "In review", description: "Engineering is checking the drawing / requirements", open: true },
    awaiting_client: { label: "Awaiting client", description: "We asked the client for more information", open: true },
    quote_sent: { label: "Quote sent", description: "Quotation sent, waiting for the client's decision", open: true },
    negotiating: { label: "Negotiating", description: "Discussing price, quantity or terms", open: true },
    won: { label: "Won", description: "Order confirmed", open: false },
    lost: { label: "Lost on quotation", description: "Price, lead time, or the client went elsewhere", open: false },
    rejected: { label: "Rejected", description: "We declined (not feasible / out of scope)", open: false },
    spam: { label: "Spam", description: "Junk submission", open: false },
};

export const contactRequestPriorities = ["low", "normal", "high", "urgent"] as const;
export const contactRequestPrioritySchema = z.enum(contactRequestPriorities);
export type ContactRequestPriority = z.infer<typeof contactRequestPrioritySchema>;

export const contactRequestSchema = z.object({
    id: z.uuid(),
    reference_id: z.string(),
    name: z.string(),
    email: z.string(),
    phone: z.string(),
    company_name: z.string().nullable(),
    subject: z.string(),
    message: z.string(),
    attachment_path: z.string().nullable(),
    attachment_name: z.string().nullable(),
    attachment_size: z.number().nullable(),
    attachment_type: z.string().nullable(),
    status: contactRequestStatusSchema,
    priority: contactRequestPrioritySchema,
    closed_reason: z.string().nullable(),
    internal_notes: z.string().nullable(),
    status_changed_at: z.string(),
    locale: z.string().nullable(),
    source_page: z.string().nullable(),
    notified_at: z.string().nullable(),
    notify_error: z.string().nullable(),
    created_at: z.string(),
    updated_at: z.string(),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;

/** The only fields the admin can change (enforced by column grants in the DB). */
export const updateContactRequestSchema = z.object({
    status: contactRequestStatusSchema.optional(),
    priority: contactRequestPrioritySchema.optional(),
    closed_reason: z.string().max(500).nullable().optional(),
    internal_notes: z.string().max(5000).nullable().optional(),
});

export type UpdateContactRequest = z.infer<typeof updateContactRequestSchema>;
