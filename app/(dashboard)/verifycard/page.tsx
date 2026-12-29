"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CreditCard,
  GraduationCap,
  HeartPulse,
  Printer,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { Button, Certificate } from "@/components/dashboard/ui";
import { callApi } from "@/lib/dashboard/api";
import { community } from "@/lib/dashboard/config";
import type { VerifiedCardCertificate } from "@/lib/dashboard/types";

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

const verifyInputStyle = {
  width: "100%",
  minHeight: "46px",
  padding: "11px 14px 11px 42px",
  border: `1px solid ${COLORS.border}`,
  borderRadius: "9px",
  backgroundColor: COLORS.white,
  color: COLORS.navy,
  fontSize: "14px",
  outlineColor: COLORS.primary,
  transition: "border-color 0.2s, box-shadow 0.2s",
} as const;

const verifyLabelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: COLORS.navy,
  marginBottom: "7px",
} as const;

/**
- Public Membership Card Verification Page (`/verifycard`).
- Allows partner schools, universities, hospitals, and blood banks to verify a card number.
 */
export default function VerifyCardPage() {
  const [busy, setBusy] = useState(false);
  const [certificate, setCertificate] =
    useState<VerifiedCardCertificate | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [queriedNumber, setQueriedNumber] = useState("");
  const [seconds, setSeconds] = useState(300);
  // const [cardPrefix, setCardPrefix] = useState(community.cardPrefix);
  const [cardDigits, setCardDigits] = useState("");
  const portalBaseUrl = (process.env.NEXT_PUBLIC_PORTAL_URL || "").replace(
    /\/+$/,
    "",
  );
  const websiteHref = portalBaseUrl ? `${portalBaseUrl}/` : "/";
  const registerHref = portalBaseUrl
    ? `${portalBaseUrl}/member-card-form`
    : "/member-card-form";

  // const prefixOptions = Array.from(
  //   new Set(["KCP", (cardPrefix || "KCP").toUpperCase()]),
  // );

  // useEffect(() => {
  //   callApi<{ cardNumberPrefix: string }>("public/settings")
  //     .then((res) => {
  //       if (res?.cardNumberPrefix) {
  //         setCardPrefix(res.cardNumberPrefix.toUpperCase());
  //       }
  //     })
  //     .catch(() => {});
  // }, []);

  useEffect(() => {
    if (!certificate?.validUntil) return;
    const tick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((certificate.validUntil - Date.now()) / 1000),
      );
      setSeconds(remaining);
      if (!remaining) {
        setCertificate(null);
        toast("The 5-minute verification certificate has expired.");
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [certificate]);

  return (
    <main className="min-h-screen bg-[#F3F4F6] flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 w-full">
      {certificate ? (
        <div className="max-w-4xl mx-auto w-full">
          <div className="no-print mb-4 px-5 py-3.5 rounded-2xl bg-[#071E4A] text-white border border-[#1D4ED8]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-card">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt="Kokan Help Foundation"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-200">
                  Kokan Help Foundation — {community.name}
                </p>
                <p className="text-sm font-semibold text-white">
                  Official Verification Certificate
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA] animate-ping" />
              <span className="text-blue-100 text-xs sm:text-sm">
                Valid for:
              </span>
              <span className="font-extrabold text-base text-white bg-white/15 border border-white/20 px-3 py-0.5 rounded-lg tabular-nums">
                {String(Math.floor(seconds / 60)).padStart(2, "0")}:
                {String(seconds % 60).padStart(2, "0")}
              </span>
            </div>
          </div>

          <Certificate data={certificate} />

          <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setCertificate(null);
                setErrorMessage(null);
              }}
              className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-sm font-semibold text-slate-900 shadow-2xs transition"
            >
              &larr; Verify Another Card
            </button>
           {/*  <button
              type="button"
              onClick={() => window.print()}
              className="btn px-5 py-2.5 text-sm"
            >
              <Printer size={16} />
              <span>Print Certificate</span>
            </button> */}
          </div>
        </div>
      ) : errorMessage ? (
        <div className="max-w-2xl mx-auto w-full space-y-4">
          {/* KCP Brand Bar */}
          <div className="px-5 py-3.5 rounded-2xl bg-[#071E4A] text-white flex items-center justify-between gap-3 shadow-card">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt="Kokan Help Foundation"
                className="w-16 h-16 object-contain shrink-0"
              />
              <div>
                <p className="text-sm font-extrabold text-white leading-tight">
                  Kokan Help Foundation
                </p>
                <p className="text-[11px] text-blue-200 font-medium">
                  {community.name} • Privilege Discount Card Verification Desk
                </p>
              </div>
            </div>
            <a
              href={websiteHref}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white transition"
            >
              <span>Website</span>
              <ArrowRight size={12} />
            </a>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-elevated overflow-hidden">
            <div className="h-2 bg-red-600" />
            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle size={28} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-red-600 text-white text-xs font-extrabold uppercase tracking-wider">
                    Verification Failed
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-semibold">
                    Not Authorized
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Card Verification Unsuccessful — Discount Not Authorized
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Queried Card Number
                  </span>
                  <span className="text-base font-extrabold text-slate-900 tabular-nums">
                    {queriedNumber || "—"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold self-start sm:self-center">
                  <span className="w-2 h-2 rounded-full bg-red-600" />
                  Do Not Honor Discount
                </span>
              </div>

              <div className="p-4 rounded-xl bg-red-50/70 border border-red-200 text-sm text-red-900 leading-relaxed space-y-1">
                <p className="font-bold text-red-800">Verification Notice</p>
                <p>{errorMessage}</p>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">
                  Partner Desk Action Protocol (Schools, Universities, Hospitals
                  &amp; Blood Banks):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-800">
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900 block mb-0.5">
                      1. Decline Welfare Concession
                    </strong>
                    Do not apply community discount rates or fee waivers to this
                    invoice.
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                    <strong className="text-slate-900 block mb-0.5">
                      2. Contact KCP Verification Desk
                    </strong>
                    Direct the visitor to Kokan Help Foundation Office or call{" "}
                    <strong className="text-slate-900 tabular-nums">
                     0330-2262264 / 0343-3089373 / 0345-2410332
                    </strong>
                    .
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  className="btn w-full sm:flex-1 py-3 text-sm"
                >
                  &larr; Re-Enter Card Number
                </button>
                <a
                  href={registerHref}
                  className="w-full sm:w-auto py-3 px-5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold transition text-center"
                >
                  New Member Registration
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-5xl mx-auto bg-white border border-slate-200/90 rounded-3xl shadow-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-[58fr_42fr]">
          {/* Left KCP Brand & Partner Guide Panel */}
          <div className="p-3 sm:p-3.5 bg-white">
            <div className="relative h-full min-h-[340px] lg:min-h-[540px] rounded-2xl overflow-hidden bg-[#071E4A] text-white p-7 sm:p-10 flex flex-col justify-between">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#071E4A]/95 via-[#0B3B8C]/90 to-[#1D4ED8]/85" />

              {/* Geometric subtle arcs */}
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

              {/* Center info */}
              <div className="relative z-10 my-auto py-4 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider text-blue-100 backdrop-blur-sm">
                  <ShieldCheck size={13} className="text-amber-300" />
                  <span>Partner Verification Portal</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] text-white">
                  Instant Card
                  <br />
                  Verification Desk
                </h2>

                <p className="text-sm text-blue-100/95 leading-relaxed max-w-md">
                  Authorized portal for Kokan Help Foundation partners to
                  confirm active Privilege Discount Cardholders before issuing
                  concessions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-sm">
                    <GraduationCap
                      size={16}
                      className="text-amber-300 mb-1.5"
                    />
                    <p className="text-xs font-bold text-white">
                      Schools &amp; Unis
                    </p>
                    <p className="text-[11px] text-blue-200 mt-0.5">
                      Tuition concessions
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-sm">
                    <Building2 size={16} className="text-emerald-300 mb-1.5" />
                    <p className="text-xs font-bold text-white">Hospitals</p>
                    <p className="text-[11px] text-blue-200 mt-0.5">
                      OPD &amp; lab relief
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3 backdrop-blur-sm">
                    <HeartPulse size={16} className="text-rose-300 mb-1.5" />
                    <p className="text-xs font-bold text-white">Blood Banks</p>
                    <p className="text-[11px] text-blue-200 mt-0.5">
                      Priority support
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom bar */}
              {/* Bottom bar */}
              <div className="relative z-10 flex flex-col items-start gap-2 pt-4 border-t border-white/15 select-none">
                {/* First line: Email Info */}
                <a
                  href="mailto:kokanhelpfoundation66@gmail.com"
                  className="flex items-center gap-2 text-xs sm:text-sm text-white font-medium hover:text-white/80 transition-colors cursor-default"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>Kokanhelpfoundation123@gmail.com</span>
                </a>

                {/* Second line: Contact Info */}
                <div className="flex items-center gap-2 text-xs sm:text-sm text-white font-medium shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>0330-2262264 / 0343-3089373 / 0345-2410332</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Verification Form Panel */}
          <div className="p-8 sm:p-10 flex flex-col justify-center bg-white">
            {/* Centered Larger Logo & Community Name */}
            <div className="flex flex-col items-center justify-center text-center mb-7">
              <img
                src="/logo-large.png"
                alt="Kokan Help Foundation"
                className="w-28 h-28 sm:w-36 sm:h-36 object-contain mb-4 drop-shadow-md"
              />
              <span
                className="block text-[25px] font-extrabold tracking-tight leading-tight"
                style={{ color: COLORS.navy }}
              >
                Kokan Help Foundation
              </span>
              <span
                className="block text-[15px] font-semibold mt-0.5"
                style={{ color: COLORS.primary }}
              >
                {community.name}
              </span>
            </div>

            <div className="mb-6 text-center">
              <h1
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: COLORS.navy }}
              >
                Verify Member Card
              </h1>
              <p
                className="text-sm mt-1.5 leading-relaxed"
                style={{ color: COLORS.muted }}
              >
                Enter the member&apos;s{" "}
                <strong style={{ color: COLORS.navy }}>Card Number Only</strong>
              </p>
            </div>

            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const digits = cardDigits.replace(/\D/g, "").trim();
                // const fullNumber = `${(cardPrefix || "KCP").toUpperCase()}-${digits}`;
                const fullNumber = `KCP-${digits}`;
                setQueriedNumber(fullNumber);
                setBusy(true);
                setErrorMessage(null);
                try {
                  const res = await callApi<VerifiedCardCertificate>(
                    "public/verify",
                    "POST",
                    { number: fullNumber },
                  );
                  setCertificate(res);
                  toast.success("Card verified successfully");
                } catch (err) {
                  const msg =
                    (err as Error)?.message || "Card verification failed";
                  toast.error(msg);
                  setErrorMessage(msg);
                } finally {
                  setBusy(false);
                }
              }}
            >
              <div>
                <label style={verifyLabelStyle}>Community Card ID</label>
                <div
                  className="flex items-center w-full min-h-[46px] rounded-[9px] bg-white overflow-hidden transition"
                  style={{
                    border: `1px solid ${COLORS.border}`,
                    outlineColor: COLORS.primary,
                  }}
                >
                  {/*  <span className="pl-3.5 pr-2.5 flex items-center justify-center shrink-0">
                    <CreditCard size={17} style={{ color: COLORS.muted }} />
                  </span> */}
                  {/* <select
                    aria-label="Card prefix"
                    value={cardPrefix}
                    onChange={(e) =>
                      setCardPrefix(e.target.value.toUpperCase())
                    }
                    className="px-2.5 py-2.5 h-[46px] text-sm font-bold border-r shrink-0 focus:outline-none cursor-pointer"
                    style={{
                      color: COLORS.navy,
                      backgroundColor: "#F8FAFC",
                      borderColor: COLORS.border,
                    }}
                  >
                    {prefixOptions.map((pfx) => (
                      <option key={pfx} value={pfx}>
                        {pfx}
                      </option>
                    ))}
                  </select> */}

                  <span
                    className="px-3 py-2.5 text-sm font-bold select-none border-r shrink-0"
                    style={{
                      color: COLORS.navy,
                      backgroundColor: "#F8FAFC",
                      borderColor: COLORS.border,
                    }}
                  >
                    KCP
                  </span>
                  <input
                    name="number"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    required
                    value={cardDigits}
                    onChange={(e) =>
                      setCardDigits(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="000000000"
                    className="w-full h-[46px] px-3.5 text-sm bg-transparent focus:outline-none tabular-nums"
                    style={{ color: COLORS.navy }}
                  />
                  <span className="pl-3.5 pr-2.5 flex items-center justify-center shrink-0">
                    <CreditCard size={17} style={{ color: COLORS.muted }} />
                  </span>
                </div>
              </div>

              <Button
                busy={busy}
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 mt-2 rounded-[9px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-[0_4px_12px_rgba(37,99,235,0.20)] transition"
              >
                <ShieldCheck size={17} />
                <span>Verify &amp; Generate Certificate</span>
              </Button>
            </form>

            {/*  <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Not registered yet?</span>
              <Link
                href="/privilege-card"
                className="font-bold text-[#2563EB] hover:text-[#1D4ED8] transition"
              >
                Apply for Discount Card →
              </Link>
            </div> */}
          </div>
        </div>
      )}
    </main>
  );
}
