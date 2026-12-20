"use client";

import { SettingsTab } from "@/components/dashboard/SettingsTab";
import { useDashboard } from "@/components/dashboard/DashboardContext";

/**
 * Portal Settings Page (`/dashboard/settings`, superadmin only).
 */
export default function SettingsPage() {
  const { data, superuser, busy, runMutation } = useDashboard();

  if (!superuser) {
    return (
      <div className="panel p-8 text-center text-base font-semibold text-red-600">
        Access denied.
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
      <SettingsTab
        settings={data.settings}
        isBusy={busy}
        onSaveSettings={(patch) =>
          runMutation("settings", patch, "Portal settings saved successfully")
        }
      />
    </div>
  );
}
