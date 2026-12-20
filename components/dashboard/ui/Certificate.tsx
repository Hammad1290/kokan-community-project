"use client";

import { community, getBranchLabel } from "@/lib/dashboard/config";
import { ShieldCheck, UserRound } from "lucide-react";
import { formatDateSafe } from "./common";
import type { VerifiedCardCertificate } from "@/lib/dashboard/types";
import Image from "next/image";
/**
 * Printable live verification certificate displayed on `/verifycard`.
 */
export function Certificate({ data }: { data: VerifiedCardCertificate }) {
  const full = `${data?.fullName || ""} ${data?.surName || ""}`.trim();
  return (
    <div
      id="printable-area"
      className="bg-white border-2 border-[#2563EB] rounded-3xl shadow-elevated p-2.5 sm:p-4"
    >
      <div className="border border-[#BFDBFE] rounded-lg p-6 sm:p-9 relative overflow-hidden">
        <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-[0.03]">
          <ShieldCheck className="w-80 h-80 text-[#2563EB]" />
        </div>

        <div className="relative text-center pb-6 border-b border-gray-300">
          <div className="inline-flex items-center justify-center mb-3">
            <Image
              src="/logo.png"
              alt="Kokan Help Foundation"
              width={192}
              height={192}
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
              priority
            />
          </div>
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#1D4ED8]">
            Kokan Help Foundation &bull; {community.name}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-black mt-1">
            Certificate of Verified Community Membership
          </h2>
          <p className="text-sm text-black mt-1.5 max-w-xl mx-auto">
            This official record certifies that the individual pictured below is
            an active registered member of our community and is eligible for
            welfare discounts at partner Schools, Universities, Hospitals, and
            Blood Banks.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#2563EB] text-[#1D4ED8] text-xs font-extrabold tracking-wide shadow-2xs">
            <ShieldCheck size={15} className="text-[#2563EB]" />
            <span>VERIFIED ACTIVE MEMBER</span>
          </div>
        </div>

        <div className="relative py-6 border-b border-gray-300 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative shrink-0">
            {data?.photo ? (
              <img
                src={data.photo}
                alt={full || "Member"}
                className="w-28 h-32 sm:w-32 sm:h-36 rounded-lg object-cover border-2 border-[#2563EB] shadow-md"
              />
            ) : (
              <div className="w-28 h-32 sm:w-32 sm:h-36 rounded-lg bg-[#EFF6FF] border-2 border-[#2563EB] flex items-center justify-center text-[#2563EB]">
                <UserRound size={42} />
              </div>
            )}
            <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold shadow-2xs whitespace-nowrap">
              ✓ Identity Verified
            </span>
          </div>

          <div className="flex-1 w-full text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-black block">
                  Member Full Name
                </span>
                <h3 className="text-xl font-extrabold text-black">
                  {full || "—"}
                </h3>
                <p className="text-sm text-black">
                  Branch:{" "}
                  <strong className="text-black">
                    {getBranchLabel(data?.branch)}
                  </strong>
                </p>
              </div>
              <div className="sm:text-right">
                <span className="text-[11px] font-bold uppercase tracking-wider text-black block">
                  Card Number
                </span>
                <span className="inline-block px-3 py-1 rounded-lg bg-black text-white text-sm font-bold mt-0.5 tabular-nums">
                  {data?.number || "—"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 text-left">
              <div className="p-3 rounded-xl bg-slate-50 border border-gray-300">
                <span className="text-[11px] font-bold uppercase text-black block">
                  Age
                </span>
                <span className="text-sm font-bold text-black mt-0.5 block">
                  {data?.age ? `${data.age} Years` : "—"}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300">
                <span className="text-[11px] font-bold uppercase text-emerald-700 block">
                  Status
                </span>
                <span className="text-sm font-extrabold text-emerald-700 mt-0.5 block">
                  ACTIVE
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-gray-300">
                <span className="text-[11px] font-bold uppercase text-black block">
                  Blood Group
                </span>
                <span className="text-sm font-extrabold text-red-700 mt-0.5 block">
                  {data?.bloodGroup || "—"}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-gray-300">
                <span className="text-[11px] font-bold uppercase text-black block">
                  Expiry Date
                </span>
                <span className="text-sm font-bold text-black mt-0.5 block tabular-nums">
                  {formatDateSafe(data?.expiry)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#2563EB] bg-[#EFF6FF]/60 flex flex-col items-center justify-center text-center p-1 shrink-0">
              <span className="text-[8px] font-extrabold uppercase tracking-tighter text-[#1D4ED8] leading-tight">
                OFFICIAL SEAL
              </span>
              <span className="text-[9px] font-black text-[#2563EB] leading-none my-0.5">
                VERIFIED
              </span>
            </div>
            <div className="text-sm">
              <p className="font-bold text-black">Kokan Help Foundation</p>
              <p className="text-xs text-black">
                Issued On:{" "}
                <strong className="text-black tabular-nums">
                  {formatDateSafe(data?.issuedAt)}
                </strong>
              </p>
              <p className="text-xs text-[#1D4ED8] font-semibold">
                Valid at Schools &bull; Universities &bull; Hospitals &bull;
                Blood Banks
              </p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <div className="inline-block px-4 pb-1 border-b border-slate-300">
              <img
                src={community.signature}
                alt="Authorized Signature"
                className="w-36 h-10 object-contain mx-auto sm:ml-auto"
              />
            </div>
            <p className="text-sm font-bold text-black mt-1">
              Authorized Representative
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-black">
              Kokan Help Foundation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
