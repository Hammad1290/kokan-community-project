/**
 * Interactive CLI script to create your initial Superadmin account in Supabase
 * via Supabase HTTP APIs (no hardcoded passwords in SQL files).
 *
 * Usage:
 *   npm run seed:superadmin
 */
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { createClient } from "@supabase/supabase-js";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(process.cwd(), ".env.development.local"));
loadEnvFile(path.join(process.cwd(), ".env.local"));
loadEnvFile(path.join(process.cwd(), ".env"));

const rawUrl = process.env.SUPABASE_URL?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!rawUrl || !serviceRoleKey) {
  console.error(
    "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env / .env.local / .env.development.local",
  );
  process.exit(1);
}

const url = new URL(rawUrl).origin;

const supabase = createClient(url, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const rl = readline.createInterface({ input, output });

try {
  console.log("\n=== Create Initial Superadmin Account ===\n");
  const username = (await rl.question("Username (e.g. kcp@SuperAdmin): ")).trim();
  const password = await rl.question("Password (min 8 chars): ");
  const fullName = (await rl.question("Full Name: ")).trim();
  const surName = (await rl.question("Sur Name: ")).trim();
  const branch = (
  await rl.question(
    "Area code (52=North Karachi, 53=Surjani, 54=Landhi, 55=Korangi, 56=Keamari, 57=Baldiya, 58=Malir, 59=Other Area) [52]: "
  )
).trim() || "52";
  const email = (await rl.question("Email [superadmin@community.org]: ")).trim() || "superadmin@community.org";
  const phone = (await rl.question("Phone [0300-0000000]: ")).trim() || "0300-0000000";
  const address = (await rl.question("Address [Head Office]: ")).trim() || "Head Office";

  if (!/^kcp@[A-Za-z0-9_.-]{3,40}$/i.test(username)) {
    throw new Error("Username must start with kcp@ followed by 3-40 valid characters.");
  }
  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }
  if (!fullName || !surName) {
    throw new Error("Full Name and Sur Name are required.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const { data, error } = await supabase
    .from("superadmins")
    .insert({
      username,
      password_hash: passwordHash,
      full_name: fullName,
      sur_name: surName,
      age: 30,
      branch,
      gender: "Male",
      email,
      phone,
      address,
    })
    .select("id, username")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  console.log(`\nSuperadmin created successfully: ${data.username} (${data.id})\n`);
} catch (err) {
  console.error("\nFailed to create superadmin:", err.message);
  process.exitCode = 1;
} finally {
  rl.close();
}
