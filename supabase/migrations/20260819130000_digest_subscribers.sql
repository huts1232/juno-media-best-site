-- Inschrijvingen voor de digest, met dubbele opt-in.
-- De site schrijft met de anon key, dus RLS staat aan en er is alleen een
-- insert-policy. Bevestigen zet `confirmed` op true en loopt via de service
-- role in /api/digest/confirm; anon heeft daar geen rechten voor en kan dus
-- ook niet andermans rij bevestigen.
create table if not exists public.digest_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  confirmed boolean not null default false,
  token text not null,
  created_at timestamptz not null default now()
);

-- Het token is de sleutel waarop de bevestiging opzoekt; dubbele tokens zouden
-- die lookup dubbelzinnig maken.
create unique index if not exists digest_subscribers_token_key
  on public.digest_subscribers (token);

alter table public.digest_subscribers enable row level security;

drop policy if exists "digest_subscribers_anon_insert" on public.digest_subscribers;

-- Alleen INSERT, en alleen onbevestigd: anon kan zichzelf niet meteen als
-- bevestigd wegschrijven en zo de dubbele opt-in overslaan.
create policy "digest_subscribers_anon_insert"
  on public.digest_subscribers
  for insert
  to anon
  with check (
    char_length(email) between 5 and 254
    and position('@' in email) > 1
    and char_length(token) between 16 and 128
    and confirmed = false
  );

-- Eerdere opzet bevestigde via een security definer functie die anon mocht
-- aanroepen. Dat pad is vervangen door de service role in de API-route.
drop function if exists public.confirm_digest_subscriber(uuid);
drop function if exists public.confirm_digest_subscriber(text);
