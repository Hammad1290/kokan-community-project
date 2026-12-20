"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  KeyRound,
  Pencil,
  Plus,
  UserCheck,
  UserX,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  Avatar,
  Button,
  IconButton,
  Modal,
  Pagination,
  ProfileFormLayout,
} from "@/components/dashboard/ui";
import { useDashboard } from "@/components/dashboard/DashboardContext";
import { StatusBadge, fullName } from "@/components/dashboard/shared";
import { getBranchLabel } from "@/lib/dashboard/config";
import type { AdminAccount } from "@/lib/dashboard/types";

type AdminsModal =
  | { kind: "admin-create" }
  | { kind: "admin-edit"; row: AdminAccount }
  | { kind: "admin-reset-password"; row: AdminAccount }
  | null;

const PAGE_SIZE = 10;

/**
 * Manage Admins Page (`/dashboard/admins`, superadmin only).
 */
export default function AdminsPage() {
  const { data, superuser, busy, runMutation, confirm } = useDashboard();

  const [adminPage, setAdminPage] = useState(1);
  const [modal, setModal] = useState<AdminsModal>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const admins = data.admins;
  const safeAdminPage = Math.min(
    adminPage,
    Math.max(1, Math.ceil(admins.length / PAGE_SIZE)),
  );
  const pagedAdmins = useMemo(
    () =>
      admins.slice(
        (safeAdminPage - 1) * PAGE_SIZE,
        safeAdminPage * PAGE_SIZE,
      ),
    [admins, safeAdminPage],
  );

  if (!superuser) {
    return (
      <div className="panel p-8 text-center text-base font-semibold text-red-600">
        Access denied.
      </div>
    );
  }

  async function submitMutation(path: string, body: unknown, msg: string) {
    await runMutation(path, body, msg);
    setModal(null);
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <>
      <div className="panel flex-1 min-h-0 flex flex-col overflow-hidden">
        <div className="shrink-0 p-4 sm:p-5 border-b border-gray-300 bg-white flex items-center justify-between">
          <span className="px-3.5 py-1.5 rounded-lg bg-black text-white text-xs font-bold tabular-nums">
            {admins.length} Admins
          </span>
          <Button
            type="button"
            className="btn text-sm"
            onClick={() => setModal({ kind: "admin-create" })}
          >
            <Plus size={16} />
            <span>Add Admin</span>
          </Button>
        </div>

        <div className="flex-1 min-h-0 overflow-auto flex flex-col">
          <table className="w-full">
            <thead className="sticky top-0 z-10">
              <tr>
                <th>Name</th>
                <th>Branch</th>
                <th>Username</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            {pagedAdmins.length > 0 && (
              <tbody>
                {pagedAdmins.map((adm) => {
                  const admName = fullName(adm?.profile);
                  return (
                    <tr
                      key={adm.id}
                      className="bg-white hover:bg-slate-100 transition-colors"
                    >
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar src={adm?.profile?.photo} size="sm" />
                          <span className="font-bold text-black text-sm">
                            {admName}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-gray-300 text-black font-semibold text-xs">
                          {getBranchLabel(adm?.profile?.branch)}
                        </span>
                      </td>
                      <td className="text-black font-semibold text-sm">
                        {adm?.username || "—"}
                      </td>
                      <td>
                        <StatusBadge
                          value={adm?.enabled ? "enabled" : "disabled"}
                        />
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <IconButton
                            icon={<Pencil size={20} />}
                            tooltip="Edit"
                            tone="default"
                            onClick={() =>
                              setModal({ kind: "admin-edit", row: adm })
                            }
                          />
                          <IconButton
                            icon={
                              adm?.enabled ? (
                                <UserX size={20} />
                              ) : (
                                <UserCheck size={20} />
                              )
                            }
                            tooltip={
                              adm?.enabled ? "Disable Admin" : "Enable Admin"
                            }
                            tone={adm?.enabled ? "danger" : "brand"}
                            onClick={() =>
                              confirm({
                                title: adm?.enabled
                                  ? "Disable Admin"
                                  : "Enable Admin",
                                message: `Are you sure you want to ${
                                  adm?.enabled ? "disable" : "enable"
                                } "${admName}"?`,
                                confirmTone: adm?.enabled ? "danger" : "brand",
                                onConfirm: () =>
                                  runMutation(
                                    `admins/${adm.id}/${
                                      adm?.enabled ? "disable" : "enable"
                                    }`,
                                    {},
                                    adm?.enabled
                                      ? "Admin disabled"
                                      : "Admin enabled",
                                  ),
                              })
                            }
                          />
                          <IconButton
                            icon={<KeyRound size={20} />}
                            tooltip="Reset Password"
                            tone="amber"
                            onClick={() => {
                              setNewPassword("");
                              setConfirmPassword("");
                              setShowNewPass(false);
                              setShowConfirmPass(false);
                              setModal({
                                kind: "admin-reset-password",
                                row: adm,
                              });
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            )}
          </table>
          {admins.length === 0 && (
            <div className="flex-1 flex items-center justify-center p-12 text-sm font-medium text-black">
              No admins found.
            </div>
          )}
        </div>

        <Pagination
          page={safeAdminPage}
          pageSize={PAGE_SIZE}
          totalItems={admins.length}
          onPageChange={setAdminPage}
        />
      </div>

      {modal?.kind === "admin-create" && (
        <Modal
          title="Add New Admin"
          onClose={() => !busy && setModal(null)}
          footer={
            <Button
              type="submit"
              form="admin-create-form"
              busy={busy}
              className="btn px-6"
            >
              Save
            </Button>
          }
        >
          <ProfileFormLayout
            formId="admin-create-form"
            mode="admin"
            showPassword
            onSave={(f) =>
              submitMutation("admins", f, "Admin account created")
            }
          />
        </Modal>
      )}

      {modal?.kind === "admin-edit" && modal.row && (
        <Modal
          title="Edit Admin Profile"
          onClose={() => !busy && setModal(null)}
          footer={
            <Button
              type="submit"
              form="admin-edit-form"
              busy={busy}
              className="btn px-6"
            >
              Save
            </Button>
          }
        >
          <ProfileFormLayout
            formId="admin-edit-form"
            mode="admin"
            initial={{
              ...(modal.row.profile || {}),
              username: modal.row.username,
            }}
            onSave={(f) =>
              submitMutation(
                `admins/${modal.row.id}`,
                f,
                "Admin profile updated",
              )
            }
          />
        </Modal>
      )}

      {modal?.kind === "admin-reset-password" && modal.row && (
        <Modal
          title={`Reset Password — ${modal.row.username}`}
          maxWidth="max-w-md"
          onClose={() => !busy && setModal(null)}
          footer={
            <Button
              type="submit"
              form="reset-password-form"
              busy={busy}
              className="btn px-6"
            >
              Save
            </Button>
          }
        >
          <form
            id="reset-password-form"
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (newPassword !== confirmPassword) {
                toast.error("Passwords do not match");
                return;
              }
              await submitMutation(
                `admins/${modal.row.id}/reset-password`,
                { password: newPassword, confirmPassword },
                "Admin password updated",
              );
            }}
          >
            <label className="block">
              <span className="label">New Password</span>
              <div className="relative">
                <input
                  type={showNewPass ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={8}
                  required
                  placeholder="Enter new password"
                  className="!pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black hover:text-[#2563EB]"
                  aria-label="Toggle new password visibility"
                >
                  {showNewPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            <label className="block">
              <span className="label">Confirm New Password</span>
              <div className="relative">
                <input
                  type={showConfirmPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                  placeholder="Re-enter new password"
                  className="!pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black hover:text-[#2563EB]"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
          </form>
        </Modal>
      )}
    </>
  );
}
