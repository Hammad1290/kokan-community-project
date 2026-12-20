"use client";

import { Button, ProfileFormLayout } from "@/components/dashboard/ui";
import { useDashboard } from "@/components/dashboard/DashboardContext";

/**
 * My Profile Page (`/dashboard/profile`).
 */
export default function ProfilePage() {
  const { data, superuser, busy, runMutation } = useDashboard();

  return (
    <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
      <div className="panel p-6 sm:p-8">
        <ProfileFormLayout
          formId="my-profile-form"
          mode={superuser ? "superadmin" : "admin"}
          readOnly={false}
          disableUsername
          initial={{
            ...(data.me?.profile || {}),
            username: data.me?.username || "",
          }}
          onSave={async (f) => {
            await runMutation("profile", f, "Profile updated successfully");
          }}
        />
        <div className="mt-6 pt-5 border-t border-gray-300 flex justify-end">
          <Button
            type="submit"
            form="my-profile-form"
            busy={busy}
            className="btn px-7"
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
