-- Ideas RLS for public (anon) access.
-- Server Actions use the service role and bypass RLS.
-- Keep these policies for any future client-side reads.

alter table public.ideas enable row level security;

drop policy if exists "anon_can_insert_ideas" on public.ideas;
drop policy if exists "public_can_read_approved_ideas" on public.ideas;

-- Optional: allow direct anon inserts (not required when using service role)
create policy "anon_can_insert_ideas"
on public.ideas
for insert
to anon, authenticated
with check (status = 'PENDING');

-- Public may only read approved ideas
create policy "public_can_read_approved_ideas"
on public.ideas
for select
to anon, authenticated
using (status = 'APPROVED');

-- NOTE:
-- insert().select() with the anon key fails under the SELECT policy above,
-- because the new row is PENDING (not APPROVED). Server code must use
-- SUPABASE_SERVICE_ROLE_KEY for insert+returning.
