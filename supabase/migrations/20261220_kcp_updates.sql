-- =============================================================================
-- Safe, Non-Destructive Database Migration (KCP Portal Updates)
-- =============================================================================
-- * Preserves ALL existing rows and data (ZERO drops or deletes).
-- * Safe to re-run (idempotent).
-- * Run this in Supabase SQL Editor BEFORE deploying the updated code.
--
-- What this migration does:
--   1. Adds `not_a_member boolean not null default false` to `card_requests`
--      and `members` (existing rows automatically get `false`).
--   2. Renames `first_name` -> `full_name` and `last_name` -> `sur_name` on
--      `superadmins`, `admins`, `card_requests`, and `members`.
--   3. Updates default `card_number_prefix` in `settings` from 'KHF' to 'KCP'
--      and switches the active settings row if it is still 'KHF'.
--   4. Updates `issue_member_card_tx` RPC to use `full_name`, `sur_name`,
--      copy `not_a_member`, and default card prefix to 'KCP'.
--   5. Reloads PostgREST schema cache so API calls see the new columns immediately.
-- =============================================================================

begin;

-- 1. Add `not_a_member` column (default false) — preserves all existing rows
alter table public.card_requests
  add column if not exists not_a_member boolean not null default false;

alter table public.members
  add column if not exists not_a_member boolean not null default false;

-- 2. Rename `first_name` -> `full_name` and `last_name` -> `sur_name` safely
do $$
declare
  tbl text;
begin
  for tbl in
    select unnest(array['superadmins', 'admins', 'card_requests', 'members'])
  loop
    if exists (
      select 1
      from information_schema.columns
      where table_schema = 'public'
        and table_name = tbl
        and column_name = 'first_name'
    ) and not exists (
      select 1
      from information_schema.columns
      where table_schema = 'public'
        and table_name = tbl
        and column_name = 'full_name'
    ) then
      execute format('alter table public.%I rename column first_name to full_name', tbl);
    end if;

    if exists (
      select 1
      from information_schema.columns
      where table_schema = 'public'
        and table_name = tbl
        and column_name = 'last_name'
    ) and not exists (
      select 1
      from information_schema.columns
      where table_schema = 'public'
        and table_name = tbl
        and column_name = 'sur_name'
    ) then
      execute format('alter table public.%I rename column last_name to sur_name', tbl);
    end if;
  end loop;
end
$$;

-- 3. Update default card prefix from 'KHF' to 'KCP'
alter table public.settings
  alter column card_number_prefix set default 'KCP';

update public.settings
set card_number_prefix = 'KCP'
where id = 1 and upper(card_number_prefix) = 'KHF';

-- 4. Update `issue_member_card_tx` RPC to use `full_name`, `sur_name`, `not_a_member`, and 'KCP'
create or replace function public.issue_member_card_tx(
  p_request_id uuid,
  p_actor_username text,
  p_actor_name text
)
returns text
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
declare
  v_req public.card_requests%rowtype;
  v_years integer := 1;
  v_prefix text := 'KCP';
  v_clean_prefix text;
  v_digits text;
  v_card_number text;
  v_exists boolean;
  v_member_id uuid;
  v_full_name text;
begin
  select * into v_req
  from public.card_requests
  where id = p_request_id
  for update;

  if not found then
    raise exception 'KCP_ERR:404:Request not found';
  end if;

  if v_req.status in ('approved', 'rejected') then
    raise exception 'KCP_ERR:409:Request already processed';
  end if;

  select
    greatest(1, least(10, coalesce(default_card_validity_years, 1))),
    coalesce(nullif(card_number_prefix, ''), 'KCP')
  into v_years, v_prefix
  from public.settings
  where id = 1;

  v_clean_prefix := left(regexp_replace(upper(trim(v_prefix)), '[^A-Z0-9]', '', 'g'), 8);
  if v_clean_prefix = '' then
    v_clean_prefix := 'KCP';
  end if;

  for i in 1..10 loop
    v_digits := lpad(
      ((('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))::bit(32)::bigint & 2147483647) % 1000000000)::text,
      9,
      '0'
    );
    v_card_number := v_clean_prefix || '-' || v_digits;

    select exists(
      select 1 from public.membership_cards where upper(number) = upper(v_card_number)
    ) into v_exists;

    exit when not v_exists;
    if i = 10 then
      raise exception 'KCP_ERR:500:Could not generate unique card number';
    end if;
  end loop;

  insert into public.members (
    request_id, full_name, sur_name, age, branch, gender,
    email, phone, blood_group, address, not_a_member, photo, file_id
  )
  values (
    v_req.id, v_req.full_name, v_req.sur_name, v_req.age, v_req.branch, v_req.gender,
    v_req.email, v_req.phone, v_req.blood_group, v_req.address,
    coalesce(v_req.not_a_member, false), v_req.photo, v_req.file_id
  )
  returning id into v_member_id;

  insert into public.membership_cards (member_id, number, expiry)
  values (v_member_id, v_card_number, now() + (v_years * interval '1 year'));

  update public.card_requests
  set status = 'approved',
      admin_reviewed_by = coalesce(admin_reviewed_by, p_actor_username),
      admin_reviewed_at = coalesce(admin_reviewed_at, now()),
      superadmin_approved_by = p_actor_username,
      superadmin_approved_at = now(),
      version = version + 1
  where id = v_req.id;

  v_full_name := trim(coalesce(v_req.full_name, '') || ' ' || coalesce(v_req.sur_name, ''));

  insert into public.request_history (request_id, actor, action, reason)
  values (v_req.id, p_actor_username, 'Approve & Issue Card', '');

  insert into public.activity_logs (actor_username, actor_name, action, target_id, target_label)
  values (
    p_actor_username,
    coalesce(nullif(p_actor_name, ''), p_actor_username),
    'Approve & Issue Card',
    v_req.id,
    v_full_name || ' (' || v_card_number || ')'
  );

  return v_card_number;
end;
$$;

revoke all on function public.issue_member_card_tx(uuid, text, text) from public, anon, authenticated;
grant execute on function public.issue_member_card_tx(uuid, text, text) to service_role;

commit;

-- 5. Refresh PostgREST HTTP API schema cache immediately
notify pgrst, 'reload schema';
