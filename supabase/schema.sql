-- Shared guestbook for prabhtheone.me. Run once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.guestbook_signatures (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  signature_png text not null,
  approved boolean not null default false,   -- moderation: new rows stay hidden until you approve them
  ip_hash text,
  constraint signature_is_png check (signature_png ~ '^data:image/png;base64,[A-Za-z0-9+/=]+$'),
  constraint signature_size check (char_length(signature_png) between 400 and 100000)
);
create index if not exists guestbook_public_idx on public.guestbook_signatures (approved, created_at desc);
create index if not exists guestbook_ip_idx on public.guestbook_signatures (ip_hash, created_at);

alter table public.guestbook_signatures enable row level security;
revoke all on public.guestbook_signatures from anon, authenticated;
grant select (id, created_at, signature_png, approved) on public.guestbook_signatures to anon;
-- Visitors can read ONLY approved rows. No insert/update/delete policies exist, so direct writes are denied.
drop policy if exists "public reads approved" on public.guestbook_signatures;
create policy "public reads approved" on public.guestbook_signatures for select to anon using (approved = true);

-- The only write path: a validated, rate-limited function (runs with owner rights, never exposes keys).
create or replace function public.submit_signature(p_png text) returns void
language plpgsql security definer set search_path = public as $$
declare ip text; h text;
begin
  if p_png is null or char_length(p_png) not between 400 and 100000 or p_png !~ '^data:image/png;base64,[A-Za-z0-9+/=]+$' then
    raise exception 'invalid signature';
  end if;
  begin
    ip := split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', 'unknown'), ',', 1);
  exception when others then ip := 'unknown';
  end;
  h := encode(sha256(convert_to(ip || ':guestbook', 'utf8')), 'hex');
  if (select count(*) from public.guestbook_signatures where ip_hash = h and created_at > now() - interval '1 hour') >= 3 then
    raise exception 'rate limit exceeded';
  end if;
  if (select count(*) from public.guestbook_signatures where approved = false and created_at > now() - interval '1 day') >= 200 then
    raise exception 'rate limit exceeded';
  end if;
  insert into public.guestbook_signatures (signature_png, ip_hash) values (p_png, h);
end $$;
revoke all on function public.submit_signature(text) from public;
grant execute on function public.submit_signature(text) to anon, authenticated;

-- Moderation (as project owner, in the SQL editor or Table Editor):
--   update public.guestbook_signatures set approved = true where id = '<id>';
--   delete from public.guestbook_signatures where id = '<id>';
