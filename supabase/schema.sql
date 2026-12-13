-- My Image (Ashli): Supabase project "My Image (Ashli)", region eu-central-2 (Zurich).
-- Applied as migrations "contact_and_subscribers" and "contact_retention_12_months" on 2026-12-13.
-- Kept here as a record; the live database is the source of truth.

-- Contact form messages: visitors may only insert; nobody can read through the public API.
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message text not null check (char_length(message) between 1 and 5000),
  lang text not null default 'en' check (lang in ('en','it','es','fr','de')),
  consent boolean not null check (consent = true)
);
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant insert (name, email, message, lang, consent) on public.contact_messages to anon;
create policy "visitors can send a message" on public.contact_messages
  for insert to anon with check (consent = true);

-- Reminder and app waitlist sign-ups: ready, but switched OFF (no insert policy, no grants yet).
create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null check (char_length(email) between 3 and 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  list text not null check (list in ('reminder','waitlist')),
  lang text not null default 'en' check (lang in ('en','it','es','fr','de')),
  consent boolean not null check (consent = true),
  unique (email, list)
);
alter table public.subscribers enable row level security;
revoke all on public.subscribers from anon, authenticated;
-- To switch on later:
--   grant insert (email, list, lang, consent) on public.subscribers to anon;
--   create policy "visitors can sign up" on public.subscribers for insert to anon with check (consent = true);

-- Retention: contact messages are deleted after 12 months (daily at 03:00 UTC).
create extension if not exists pg_cron;
select cron.schedule('delete-old-contact-messages', '0 3 * * *',
  $$delete from public.contact_messages where created_at < now() - interval '12 months'$$);
