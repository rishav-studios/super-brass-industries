-- ============================================================================
-- Contact requests (website enquiries / RFQs)
--
-- * Website inserts rows from the server with the secret (service-role) key,
--   which bypasses RLS. Nothing is insertable or readable with the public key.
-- * The single admin (listed in public.admins) reads and manages requests from
--   apps/admin with their own logged-in session, enforced by RLS.
-- * Every status change is recorded in contact_request_status_history.
-- ============================================================================

-- ─── Enums ──────────────────────────────────────────────────────────────────

create type public.contact_request_status as enum (
    'new',              -- just arrived, nobody has looked yet
    'in_review',        -- engineering is checking the drawing / requirements
    'awaiting_client',  -- we asked the client for more information
    'quote_sent',       -- quotation sent, waiting for the client's decision
    'negotiating',      -- discussing price, quantity or terms
    'won',              -- order confirmed
    'lost',             -- lost on quotation (price, lead time, went elsewhere)
    'rejected',         -- we declined (not feasible, out of scope)
    'spam'              -- junk; hidden from the main list
);

create type public.contact_request_priority as enum ('low', 'normal', 'high', 'urgent');

-- ─── Admins ─────────────────────────────────────────────────────────────────
-- Create the admin user in Supabase Auth, then:
--   insert into public.admins (user_id) values ('<auth user uuid>');

create table public.admins (
    user_id    uuid primary key references auth.users (id) on delete cascade,
    created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create policy "Admins can see their own admin row"
    on public.admins for select
    to authenticated
    using (user_id = (select auth.uid()));

revoke all on public.admins from anon;
revoke insert, update, delete on public.admins from authenticated;

-- ─── Contact requests ───────────────────────────────────────────────────────

create table public.contact_requests (
    id                uuid primary key default gen_random_uuid(),
    reference_id      text not null unique,

    -- submitted by the visitor
    name              text not null check (char_length(name) between 2 and 100),
    email             text not null check (char_length(email) <= 254),
    phone             text not null check (char_length(phone) <= 25),
    company_name      text check (char_length(company_name) <= 200),
    subject           text not null check (char_length(subject) between 3 and 150),
    message           text not null check (char_length(message) between 10 and 3000),

    -- optional drawing, stored in the private "contact-attachments" bucket
    attachment_path   text unique,
    attachment_name   text,
    attachment_size   bigint check (attachment_size is null or attachment_size <= 15728640),
    attachment_type   text,

    -- managed by the admin
    status            public.contact_request_status not null default 'new',
    priority          public.contact_request_priority not null default 'normal',
    closed_reason     text,   -- why it was lost / rejected
    internal_notes    text,
    status_changed_at timestamptz not null default now(),

    -- context
    locale            text,
    source_page       text,
    ip_hash           text,   -- salted SHA-256, never the raw IP
    user_agent        text,

    -- owner notification email
    notified_at       timestamptz,
    notify_error      text,

    created_at        timestamptz not null default now(),
    updated_at        timestamptz not null default now()
);

comment on table public.contact_requests is 'Enquiries / RFQs submitted through the website contact form.';

create index contact_requests_status_created_idx on public.contact_requests (status, created_at desc);
create index contact_requests_created_idx on public.contact_requests (created_at desc);
create index contact_requests_email_idx on public.contact_requests (email);

alter table public.contact_requests enable row level security;

create policy "Admins can read contact requests"
    on public.contact_requests for select
    to authenticated
    using ((select public.is_admin()));

create policy "Admins can update contact requests"
    on public.contact_requests for update
    to authenticated
    using ((select public.is_admin()))
    with check ((select public.is_admin()));

create policy "Admins can delete contact requests"
    on public.contact_requests for delete
    to authenticated
    using ((select public.is_admin()));

-- The public key gets nothing; the admin may only edit the management fields.
revoke all on public.contact_requests from anon;
revoke insert, update on public.contact_requests from authenticated;
grant update (status, priority, closed_reason, internal_notes) on public.contact_requests to authenticated;

-- ─── Status history ─────────────────────────────────────────────────────────

create table public.contact_request_status_history (
    id          bigint generated always as identity primary key,
    request_id  uuid not null references public.contact_requests (id) on delete cascade,
    from_status public.contact_request_status,          -- null for the initial row
    to_status   public.contact_request_status not null,
    changed_by  uuid references auth.users (id) on delete set null, -- null = system
    changed_at  timestamptz not null default now()
);

create index contact_request_status_history_request_idx
    on public.contact_request_status_history (request_id, changed_at desc);

alter table public.contact_request_status_history enable row level security;

create policy "Admins can read status history"
    on public.contact_request_status_history for select
    to authenticated
    using ((select public.is_admin()));

revoke all on public.contact_request_status_history from anon;
revoke insert, update, delete on public.contact_request_status_history from authenticated;

-- ─── Triggers ───────────────────────────────────────────────────────────────

create or replace function public.contact_requests_before_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at := now();
    if new.status is distinct from old.status then
        new.status_changed_at := now();
    end if;
    return new;
end;
$$;

create trigger contact_requests_before_update
    before update on public.contact_requests
    for each row execute function public.contact_requests_before_update();

create or replace function public.contact_requests_log_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if tg_op = 'INSERT' then
        insert into public.contact_request_status_history (request_id, from_status, to_status, changed_by)
        values (new.id, null, new.status, (select auth.uid()));
    elsif new.status is distinct from old.status then
        insert into public.contact_request_status_history (request_id, from_status, to_status, changed_by)
        values (new.id, old.status, new.status, (select auth.uid()));
    end if;
    return null;
end;
$$;

create trigger contact_requests_log_status
    after insert or update of status on public.contact_requests
    for each row execute function public.contact_requests_log_status();

-- ─── Rate limiting (used by the website's API routes) ───────────────────────

create table public.rate_limit_events (
    id         bigint generated always as identity primary key,
    key        text not null,   -- e.g. "contact:<ip hash>"
    created_at timestamptz not null default now()
);

create index rate_limit_events_key_created_idx on public.rate_limit_events (key, created_at desc);

alter table public.rate_limit_events enable row level security;
revoke all on public.rate_limit_events from anon, authenticated;

-- Records a hit for p_key and returns true while the caller is within
-- p_max hits per p_window. Only the server (service role) may call it.
create or replace function public.hit_rate_limit(p_key text, p_max integer, p_window interval)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
    hits integer;
begin
    -- keep the table small: forget events older than a day for this key
    delete from public.rate_limit_events
    where key = p_key and created_at < now() - interval '1 day';

    select count(*) into hits
    from public.rate_limit_events
    where key = p_key and created_at > now() - p_window;

    if hits >= p_max then
        return false;
    end if;

    insert into public.rate_limit_events (key) values (p_key);
    return true;
end;
$$;

revoke all on function public.hit_rate_limit(text, integer, interval) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text, integer, interval) to service_role;

-- ─── Storage: drawings / attachments ────────────────────────────────────────
-- Private bucket. The website hands out one-time signed upload URLs from the
-- server; only the admin can read or delete files.

insert into storage.buckets (id, name, public, file_size_limit)
values ('contact-attachments', 'contact-attachments', false, 15728640)
on conflict (id) do nothing;

create policy "Admins can read contact attachments"
    on storage.objects for select
    to authenticated
    using (bucket_id = 'contact-attachments' and (select public.is_admin()));

create policy "Admins can delete contact attachments"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'contact-attachments' and (select public.is_admin()));
