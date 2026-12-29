"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/dashboard/ui";
import { callApi } from "@/lib/dashboard/api";
import { community } from "@/lib/dashboard/config";

const COLORS = {
  primary: "#2563EB",
  primaryDark: "#1D4ED8",
  navy: "#0F172A",
  text: "#334155",
  muted: "#64748B",
  border: "#E2E8F0",
  lightBlue: "#EFF6FF",
  blueBorder: "#BFDBFE",
  white: "#FFFFFF",
};

const loginInputStyle = {
  width: "100%",
  minHeight: "44px",
  padding: "11px 14px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: "9px",
  backgroundColor: COLORS.white,
  color: COLORS.navy,
  fontSize: "14px",
  outlineColor: COLORS.primary,
  transition: "border-color 0.2s, box-shadow 0.2s",
} as const;

const loginLabelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: COLORS.navy,
  marginBottom: "7px",
} as const;

/**
 * Staff Sign-In Page (`/login`).
 * Authenticates admin/superadmin via POST `/api/auth/login` and enters `/dashboard`.
 */
export default function LoginPage() {
  const [busy, setBusy] = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <main className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-5xl bg-white border border-slate-200/90 rounded-3xl shadow-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-[60fr_40fr]">
        {/* Left Visual Panel (Inset rounded card inside the white frame) */}
        <div className="p-3 sm:p-3.5 bg-white">
          <div className="relative h-full min-h-[340px] lg:min-h-[540px] rounded-2xl overflow-hidden bg-[#071E4A] text-white p-7 sm:p-10 flex flex-col justify-between">
            {/* Background photo + deep royal-blue gradient */}
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=80"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#071E4A]/95 via-[#0B3B8C]/88 to-[#1D4ED8]/82" />

            {/* Subtle geometric curved arcs */}
            <svg
              viewBox="0 0 600 600"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
              preserveAspectRatio="none"
            >
              <circle
                cx="80"
                cy="540"
                r="260"
                stroke="white"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <circle
                cx="80"
                cy="540"
                r="360"
                stroke="white"
                strokeOpacity="0.2"
                strokeWidth="1.2"
              />
              <circle
                cx="80"
                cy="540"
                r="460"
                stroke="white"
                strokeOpacity="0.14"
                strokeWidth="1.2"
              />
            </svg>

            {/* Top bar: public/logo.svg + Back to website */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt={community.name}
                  className="w-16 h-16 object-contain drop-shadow-md shrink-0"
                />
                <div className="leading-tight">
                  <span className="block text-sm font-extrabold tracking-tight text-white">
                    {community.name}
                  </span>
                  <span className="block text-[11px] font-medium text-blue-200">
                    Kokan Help Foundation
                  </span>
                </div>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold text-white backdrop-blur-sm transition shrink-0"
              >
                <span>Back to website</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* Middle hero headline & summary */}
            <div className="relative z-10 my-8 space-y-4 max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
                <ShieldCheck size={13} className="text-amber-300" />
                <span>Admin &amp; Card Portal</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-white">
                Hello,
                <br />
                Community Team!
              </h2>

              <p className="text-sm text-blue-100/95 leading-relaxed">
                Review Discount Card applications, verify members for partner
                schools, universities &amp; hospitals, and manage community
                welfare records securely from one place.
              </p>
            </div>

            {/* Bottom bar */}
            <div className="relative z-10 flex items-center justify-between gap-4 pt-4 border-t border-white/15">
              <p className="text-xs text-blue-200/90 font-medium">
                © {new Date()?.getFullYear() || 2027} {community.name}
              </p>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-6 h-1 rounded-full bg-white" />
                <span className="w-3 h-1 rounded-full bg-white/40" />
                <span className="w-3 h-1 rounded-full bg-white/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10 flex flex-col justify-center bg-white">
          <div className="flex flex-col items-center text-center mb-7">
            <img
              src="/logo.png"
              alt={community.name}
              className="w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-md mb-3"
            />
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{ color: COLORS.navy }}
            >
              {community.name}
            </span>
          </div>

          <div className="mb-6">
            <h1
              className="text-2xl font-extrabold tracking-tight"
              style={{ color: COLORS.navy }}
            >
              Welcome Back!
            </h1>
            <p className="text-sm mt-1" style={{ color: COLORS.muted }}>
              Enter your staff username and password to continue.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              try {
                await callApi(
                  "auth/login",
                  "POST",
                  Object.fromEntries(new FormData(e.currentTarget)),
                );
                toast.success("Signed in successfully");
                location.assign("/dashboard");
              } catch (err) {
                toast.error((err as Error)?.message || "Login failed");
              } finally {
                setBusy(false);
              }
            }}
          >
            <div>
              <label style={loginLabelStyle}>Username</label>
              <div className="relative">
                <User
                  size={16}
                  style={{ color: COLORS.muted }}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  name="username"
                  placeholder="kcp@Username"
                  required
                  autoComplete="username"
                  style={{ ...loginInputStyle, paddingLeft: "40px" }}
                />
              </div>
            </div>

            <div>
              <label style={loginLabelStyle}>Password</label>
              <div className="relative">
                <Lock
                  size={16}
                  style={{ color: COLORS.muted }}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  name="password"
                  type={showPass ? "text" : "password"}
                  placeholder="Enter password"
                  required
                  autoComplete="current-password"
                  style={{
                    ...loginInputStyle,
                    paddingLeft: "40px",
                    paddingRight: "42px",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#2563EB] p-1 transition"
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <Button
              busy={busy}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 mt-2 rounded-[9px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-[0_4px_12px_rgba(37,99,235,0.20)] transition"
            >
              <span>Sign In</span>
              <ArrowRight size={16} />
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
