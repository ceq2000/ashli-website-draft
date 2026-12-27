-- Imago Methods: free email alert for new contact messages (Brevo, EU).
-- Paste this whole file into the Supabase SQL editor:
-- https://supabase.com/dashboard/project/nyrvakurkldvecfixeel/sql/new
--
-- Before running it, create a free Brevo account (brevo.com), verify a sender
-- address under Senders, and create an API key under SMTP & API > API keys.
-- Then replace the two placeholders in step 1. Never commit the real key.
--
-- The alert email says only that a new message arrived and links to the
-- dashboard. It never contains the visitor's name, address or message.

-- 1. Secrets, stored encrypted in Supabase Vault (run once)
select vault.create_secret('PASTE-YOUR-BREVO-API-KEY', 'brevo_api_key');
select vault.create_secret('PASTE-YOUR-VERIFIED-SENDER-ADDRESS', 'alert_sender');
select vault.create_secret('sartorelliashli@gmail.com', 'alert_to');

-- 2. The alert
create extension if not exists pg_net with schema extensions;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.alert_new_contact_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  api_key text;
  sender  text;
  rcpt    text;
begin
  select decrypted_secret into api_key from vault.decrypted_secrets where name = 'brevo_api_key';
  select decrypted_secret into sender  from vault.decrypted_secrets where name = 'alert_sender';
  select decrypted_secret into rcpt    from vault.decrypted_secrets where name = 'alert_to';
  if api_key is null or sender is null or rcpt is null then
    return new;
  end if;
  perform net.http_post(
    url := 'https://api.brevo.com/v3/smtp/email',
    headers := jsonb_build_object('api-key', api_key, 'content-type', 'application/json', 'accept', 'application/json'),
    body := jsonb_build_object(
      'sender', jsonb_build_object('name', 'Imago Methods website', 'email', sender),
      'to', jsonb_build_array(jsonb_build_object('email', rcpt)),
      'subject', 'New message on your Imago Methods website',
      'textContent', 'Someone wrote to you through the contact form on your Imago Methods website.' || chr(10) || chr(10) ||
        'Read it in Supabase: https://supabase.com/dashboard/project/nyrvakurkldvecfixeel/editor (Table editor, then contact_messages).' || chr(10) || chr(10) ||
        'For privacy, this email does not include the message or who sent it.'
    )
  );
  return new;
exception when others then
  return new; -- an alert problem must never stop a visitor's message from being saved
end;
$$;
revoke all on function private.alert_new_contact_message() from public, anon, authenticated;

drop trigger if exists alert_new_contact_message on public.contact_messages;
create trigger alert_new_contact_message
  after insert on public.contact_messages
  for each row execute function private.alert_new_contact_message();

-- 3. Test: send yourself a message through the contact form, then check
-- select status_code, content from net._http_response order by created desc limit 3;
-- 201 means Brevo accepted the email.
