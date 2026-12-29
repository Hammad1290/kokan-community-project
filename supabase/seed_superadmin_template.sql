-- =============================================================================
-- Optional SQL Template to Create Initial Superadmin Manually
-- (Prefer running `npm run seed:superadmin` which handles hashing automatically)
-- =============================================================================
-- 1. Generate a bcrypt hash locally:
--    node -e "require('bcryptjs').hash(process.argv[1], 12).then(console.log)" "YOUR_STRONG_PASSWORD"
-- 2. Replace the placeholders below and run once in Supabase SQL Editor.

insert into public.superadmins (
  username,
  password_hash,
  full_name,
  sur_name,
  age,
  branch,
  gender,
  email,
  phone,
  address
) values (
  'kcp@SuperAdmin',
  '$2b$12$/5VGiiXjMzaMj4OiSr7geuE1tUGaNCccQGzt4lyLNLTElT2dDRPAC',
  'First',
  'Last',
  30,
  '92',
  'Male',
  'superadmin@community.org',
  '0300-0000000',
  'Community Head Office'
);
