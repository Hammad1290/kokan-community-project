"use client";

import { useEffect, useState } from "react";
import { Save, Settings2 } from "lucide-react";
import { PortalLoader } from "./ui";

export interface PortalSettingsData {
  requireSuperadminApproval: boolean;
  allowPublicApplications: boolean;
  defaultCardValidityYears: number;
  cardNumberPrefix: string;
  updatedBy?: string | null;
}

interface SettingsTabProps {
  settings: PortalSettingsData;
  isBusy: boolean;
  onSaveSettings: (patch: PortalSettingsData) => Promise<void>;
}

export function SettingsTab({
  settings,
  isBusy,
  onSaveSettings,
}: SettingsTabProps) {
  const [requireSuperadminApproval, setRequireSuperadminApproval] = useState(
    settings?.requireSuperadminApproval ?? true,
  );
  const [allowPublicApplications, setAllowPublicApplications] = useState(
    settings?.allowPublicApplications ?? true,
  );
  const [defaultCardValidityYears, setDefaultCardValidityYears] = useState(
    String(settings?.defaultCardValidityYears ?? 1),
  );
  const [cardNumberPrefix, setCardNumberPrefix] = useState(
    settings?.cardNumberPrefix || "KCP",
  );

  useEffect(() => {
    setRequireSuperadminApproval(settings?.requireSuperadminApproval ?? true);
    setAllowPublicApplications(settings?.allowPublicApplications ?? true);
    setDefaultCardValidityYears(
      String(settings?.defaultCardValidityYears ?? 1),
    );
    setCardNumberPrefix(settings?.cardNumberPrefix || "KCP");
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSettings({
      requireSuperadminApproval,
      allowPublicApplications,
      defaultCardValidityYears: Number(defaultCardValidityYears) || 1,
      cardNumberPrefix: cardNumberPrefix.trim().toUpperCase() || "KCP",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-300 rounded-lg shadow-card overflow-hidden"
    >
      <div className="p-5 border-b border-gray-300 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/30 flex items-center justify-center">
            <Settings2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Superadmin Configuration
            </span>
            <h2 className="text-base font-bold text-black">
              Portal Approval &amp; Card Settings
            </h2>
          </div>
        </div>
        {settings?.updatedBy && (
          <span className="text-xs text-black">
            Last updated by{" "}
            <strong className="text-black">{settings.updatedBy}</strong>
          </span>
        )}
      </div>

      <div className="p-6 space-y-5">
        {/* Setting 1: Toggle Superadmin Approval Gate */}
        <div className="p-4 rounded-xl border border-gray-300 bg-white flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-black">
              Require Superadmin Final Approval for Card Requests
            </p>
            <p className="text-sm text-black mt-1 max-w-2xl leading-relaxed">
              When <strong>Enabled</strong>, Admin verification forwards
              requests to Superadmin before issuing a card. When{" "}
              <strong>Disabled</strong>, any Admin approval immediately
              generates &amp; activates the member card without asking
              Superadmin.
            </p>
          </div>
          <button
            type="button"
            disabled={isBusy}
            onClick={() => setRequireSuperadminApproval((prev) => !prev)}
            className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
              requireSuperadminApproval ? "bg-[#2563EB]" : "bg-black/25"
            }`}
            role="switch"
            aria-checked={requireSuperadminApproval}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow transition duration-200 ${
                requireSuperadminApproval ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Setting 2: Allow Public Applications */}
        <div className="p-4 rounded-xl border border-gray-300 bg-white flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-black">
              Accept Public Card Applications (/member-card-form)
            </p>
            <p className="text-sm text-black mt-1 max-w-2xl leading-relaxed">
              Toggle off if you temporarily want to pause public registrations
              while keeping staff walk-in entry active.
            </p>
          </div>
          <button
            type="button"
            disabled={isBusy}
            onClick={() => setAllowPublicApplications((prev) => !prev)}
            className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
              allowPublicApplications ? "bg-[#2563EB]" : "bg-black/25"
            }`}
            role="switch"
            aria-checked={allowPublicApplications}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow transition duration-200 ${
                allowPublicApplications ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Setting 3 & 4: Validity Years & Card Prefix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="label">Default Card Validity (Years)</label>
            <input
              type="number"
              min={1}
              max={10}
              disabled={isBusy}
              value={defaultCardValidityYears}
              onChange={(e) => setDefaultCardValidityYears(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Unique Card Number Prefix</label>
            <input
              type="text"
              maxLength={8}
              disabled={isBusy}
              value={cardNumberPrefix}
              onChange={(e) => setCardNumberPrefix(e.target.value.toUpperCase())}
              className="uppercase tabular-nums"
            />
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-white border-t border-gray-300 flex justify-end">
        <button
          type="submit"
          disabled={isBusy}
          className="btn px-6 py-2.5 text-sm"
        >
          {isBusy ? (
            <PortalLoader size="sm" tone="white" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>Save Portal Settings</span>
        </button>
      </div>
    </form>
  );
}
