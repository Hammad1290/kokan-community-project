-- =============================================================================
-- Community Portal Database Schema (Supabase PostgreSQL + HTTP APIs)
-- =============================================================================
-- Run this script once in the Supabase SQL Editor for BOTH your Development
-- and Production Supabase projects.
--
-- Security Architecture:
--   * All tables live in `public` so Supabase Data APIs (`supabase.from(...)`)
--     work out of the box without exposing custom schemas.
--   * Row Level Security (RLS) is ENABLED on every table with ZERO public/anon
--     policies and privileges revoked from `anon` and `authenticated`.
--   * Only the Next.js backend using `SUPABASE_SERVICE_ROLE_KEY` can access
--     tables or call the `service_role` RPC functions.
-- =============================================================================

-- 1. Superadmin Accounts
create table if not exists public.superadmins (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  full_name text not null,
  sur_name text not null,
  age integer,
  branch text not null,
  gender text,
  email text,
  phone text,
  address text,
  photo text,
  file_id text,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Branch Admin Accounts
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  full_name text not null,
  sur_name text not null,
  age integer not null,
  branch text not null,
  gender text not null,
  email text not null,
  phone text not null,
  address text not null,
  photo text,
  file_id text,
  enabled boolean not null default true,
  deleted boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Active Staff Login Sessions
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  actor uuid not null,
  role text not null check (role in ('superadmin', 'admin')),
  expires timestamptz not null,
  created_at timestamptz not null default now()
);

-- 4. Membership Card Applications (Public Form + Manual Staff Entry)
create table if not exists public.card_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  sur_name text not null,
  age integer not null,
  branch text not null,
  gender text not null,
  email text not null,
  phone text not null,
  blood_group text not null,
  address text not null,
  not_a_member boolean not null default false,
  photo text,
  file_id text,
  status text not null default 'pending' check (status in ('pending', 'pending_superadmin', 'approved', 'rejected')),
  submitted_by text not null default 'Public Form',
  admin_reviewed_by text,
  admin_reviewed_at timestamptz,
  superadmin_approved_by text,
  superadmin_approved_at timestamptz,
  rejected_by text,
  rejected_at timestamptz,
  rejection_reason text,
  created_at timestamptz not null default now(),
  version integer not null default 0,
  submission_key uuid unique
);

-- 5. Approved Community Members
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  request_id uuid unique references public.card_requests(id),
  full_name text not null,
  sur_name text not null,
  age integer not null,
  branch text not null,
  gender text not null,
  email text not null,
  phone text not null,
  blood_group text not null,
  address text not null,
  not_a_member boolean not null default false,
  photo text,
  file_id text,
  deleted boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Issued Membership Cards
create table if not exists public.membership_cards (
  id uuid primary key default gen_random_uuid(),
  member_id uuid unique references public.members(id),
  number text unique not null,
  issued_at timestamptz not null default now(),
  expiry timestamptz not null default (now() + interval '1 year'),
  renewed_at timestamptz,
  blocked boolean not null default false,
  blocked_at timestamptz,
  blocked_by text
);

-- 7. Portal Configuration (Single Row id = 1)
create table if not exists public.settings (
  id integer primary key check (id = 1),
  require_approval boolean not null default true,
  allow_public_applications boolean not null default true,
  default_card_validity_years integer not null default 1,
  card_number_prefix text not null default 'KCP',
  updated_by text,
  updated_at timestamptz not null default now()
);

insert into public.settings (id) values (1) on conflict (id) do nothing;

-- 8. Staff Audit Activity Logs
create table if not exists public.activity_logs (
  id bigint generated always as identity primary key,
  actor_username text not null,
  actor_name text not null,
  action text not null,
  target_id uuid,
  target_label text,
  reason text,
  created_at timestamptz not null default now()
);

-- 9. Per-Request Audit Trail
create table if not exists public.request_history (
  id bigint generated always as identity primary key,
  request_id uuid references public.card_requests(id),
  actor text not null,
  action text not null,
  reason text,
  created_at timestamptz not null default now()
);

-- 10. Fixed-Window API Rate Limits
create table if not exists public.rate_limits (
  key text primary key,
  bucket bigint not null,
  hits integer not null
);

-- Performance Indexes
create index if not exists idx_card_requests_created_at on public.card_requests (created_at desc);
create index if not exists idx_card_requests_status_created on public.card_requests (status, created_at desc);
create index if not exists idx_membership_cards_issued_at on public.membership_cards (issued_at desc);
create index if not exists idx_membership_cards_number_upper on public.membership_cards (upper(number));
create index if not exists idx_members_request_id on public.members (request_id);
create index if not exists idx_admins_active_created on public.admins (deleted, created_at desc);
create index if not exists idx_sessions_expires on public.sessions (expires);
create index if not exists idx_sessions_actor on public.sessions (actor);
create index if not exists idx_activity_logs_id_desc on public.activity_logs (id desc);
create index if not exists idx_request_history_req on public.request_history (request_id, id desc);

-- =============================================================================
-- Row Level Security: Block ALL direct browser/anon/authenticated access
-- =============================================================================
do $$
declare
  tbl text;
begin
  for tbl in
    select unnest(array[
      'superadmins',
      'admins',
      'sessions',
      'card_requests',
      'members',
      'membership_cards',
      'settings',
      'activity_logs',
      'request_history',
      'rate_limits'
    ])
  loop
    execute format('alter table public.%I enable row level security', tbl);
    execute format('revoke all on table public.%I from anon, authenticated, public', tbl);
    execute format('grant all on table public.%I to service_role', tbl);
  end loop;
end
$$;

grant usage on schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

-- =============================================================================
-- Minimal Atomic RPC Functions (invoked ONLY by Next.js server via service_role)
-- =============================================================================

-- 1. Atomic fixed-window rate limiter + periodic cleanup of stale buckets
create or replace function public.check_rate_limit(
  p_key text,
  p_bucket bigint
)
returns integer
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
declare
  v_hits integer;
begin
  insert into public.rate_limits (key, bucket, hits)
  values (p_key, p_bucket, 1)
  on conflict (key) do update
    set hits = case
      when public.rate_limits.bucket = excluded.bucket
      then public.rate_limits.hits + 1
      else 1
    end,
    bucket = excluded.bucket
  returning hits into v_hits;

  return v_hits;
end;
$$;

-- 2. Atomic approval + card number generation + member & card issuance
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
  v_area_code text;
  v_member_digit text;
  v_random_digits text;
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

  v_area_code := trim(coalesce(v_req.branch, ''));
  if v_area_code !~ '^[0-9]{2}$' then
    v_area_code := '59';
  end if;

  v_member_digit := case when coalesce(v_req.not_a_member, false) then '0' else '1' end;

  for i in 1..20 loop
    v_random_digits := lpad(
      ((('x' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))::bit(32)::bigint & 2147483647) % 1000000)::text,
      6,
      '0'
    );
    v_digits := v_area_code || v_member_digit || v_random_digits;
    v_card_number := v_clean_prefix || '-' || v_digits;

    select exists(
      select 1 from public.membership_cards where upper(number) = upper(v_card_number)
    ) into v_exists;

    exit when not v_exists;
    if i = 20 then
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

-- 3. Atomic settings update + auto-issue pending_superadmin requests if approval gate is turned off
create or replace function public.update_settings_tx(
  p_require_approval boolean,
  p_allow_public_applications boolean,
  p_default_card_validity_years integer,
  p_card_number_prefix text,
  p_actor_username text,
  p_actor_name text
)
returns void
language plpgsql
security definer
set search_path = public, pg_catalog
as $$
declare
  v_req record;
begin
  update public.settings
  set require_approval = p_require_approval,
      allow_public_applications = p_allow_public_applications,
      default_card_validity_years = p_default_card_validity_years,
      card_number_prefix = p_card_number_prefix,
      updated_by = p_actor_name,
      updated_at = now()
  where id = 1;

  if not p_require_approval then
    for v_req in
      select id from public.card_requests
      where status = 'pending_superadmin'
      for update
    loop
      perform public.issue_member_card_tx(v_req.id, p_actor_username, p_actor_name);
    end loop;
  end if;

  insert into public.activity_logs (actor_username, actor_name, action, target_label)
  values (
    p_actor_username,
    coalesce(nullif(p_actor_name, ''), p_actor_username),
    'Update Portal Settings',
    'Prefix: ' || p_card_number_prefix || ', Validity: ' || p_default_card_validity_years || 'y'
  );
end;
$$;

-- Restrict RPC execution strictly to service_role
revoke all on function public.check_rate_limit(text, bigint) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, bigint) to service_role;

revoke all on function public.issue_member_card_tx(uuid, text, text) from public, anon, authenticated;
grant execute on function public.issue_member_card_tx(uuid, text, text) to service_role;

revoke all on function public.update_settings_tx(boolean, boolean, integer, text, text, text) from public, anon, authenticated;
grant execute on function public.update_settings_tx(boolean, boolean, integer, text, text, text) to service_role;

-- Refresh PostgREST HTTP API schema cache immediately
notify pgrst, 'reload schema';
