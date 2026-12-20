"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckSquare,
  CreditCard,
  Eye,
  Pencil,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  Avatar,
  Button,
  IconButton,
  Modal,
  Pagination,
  ProfileFormLayout,
  formatDateSafe,
} from "@/components/dashboard/ui";
import { useDashboard } from "@/components/dashboard/DashboardContext";
import {
  CardViewModal,
  StatusBadge,
  fullName,
} from "@/components/dashboard/shared";
import { getBranchLabel } from "@/lib/dashboard/config";
import type { MemberRequest } from "@/lib/dashboard/types";

type RequestsModal =
  | { kind: "new-member" }
  | { kind: "review"; row: MemberRequest }
  | { kind: "status"; row: MemberRequest }
  | {
      kind: "card-view";
      card: {
        number: string | null;
        expiry: string | null;
        issuedAt: string | null;
        blocked: boolean;
        profile: MemberRequest["profile"];
      };
    }
  | null;

const PAGE_SIZE = 10;

const statusTabs = [
  { key: "pending", label: "Pending" },
  { key: "pending_superadmin", label: "Pending Superadmin" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
  { key: "all", label: "All" },
];

/**
 * Member Requests Page (`/dashboard/requests`).
 * Uses preloaded `requests` from DashboardContext and handles create, edit, approve/reject/reopen.
 */
export default function RequestsPage() {
  const { data, superuser, isFetching, busy, setBusy, refresh, runMutation } =
    useDashboard();

  const requests = data.requests;
  const role = data.me?.role;

  const [reqTab, setReqTab] = useState<string>(() =>
    role === "superadmin" ? "pending_superadmin" : "pending",
  );
  const roleDefaultAppliedRef = useRef<string | null>(role || null);
  const [reqSearch, setReqSearch] = useState("");
  const [reqPage, setReqPage] = useState(1);

  const [modal, setModal] = useState<RequestsModal>(null);
  const [decision, setDecision] = useState<"approve" | "reject" | "reopen">(
    "approve",
  );
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!role) return;
    if (roleDefaultAppliedRef.current !== role) {
      roleDefaultAppliedRef.current = role;
      setReqTab(role === "superadmin" ? "pending_superadmin" : "pending");
      setReqPage(1);
    }
  }, [role]);

  const filteredRequests = useMemo(() => {
    const q = reqSearch.trim().toLowerCase();
    return requests.filter((r) => {
      const matchesTab = reqTab === "all" || r?.status === reqTab;
      if (!matchesTab) return false;
      if (!q) return true;
      const person = fullName(r?.profile).toLowerCase();
      const phone = String(r?.profile?.phone || "").toLowerCase();
      const email = String(r?.profile?.email || "").toLowerCase();
      const branch = getBranchLabel(r?.profile?.branch).toLowerCase();
      const cardNo = String(r?.cardNumber || "").toLowerCase();
      return (
        person.includes(q) ||
        phone.includes(q) ||
        email.includes(q) ||
        branch.includes(q) ||
        cardNo.includes(q)
      );
    });
  }, [requests, reqTab, reqSearch]);

  const safeReqPage = Math.min(
    reqPage,
    Math.max(1, Math.ceil(filteredRequests.length / PAGE_SIZE)),
  );
  const pagedRequests = useMemo(
    () =>
      filteredRequests.slice(
        (safeReqPage - 1) * PAGE_SIZE,
        safeReqPage * PAGE_SIZE,
      ),
    [filteredRequests, safeReqPage],
  );

  async function submitMutation(path: string, body: unknown, msg: string) {
    await runMutation(path, body, msg);
    setModal(null);
    setReason("");
  }

  return (
    <>
      <div className="panel flex-1 min-h-0 flex flex-col overflow-hidden">
        <div className="shrink-0 p-4 sm:p-5 border-b border-gray-300 bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              className="btn text-sm"
              onClick={() => setModal({ kind: "new-member" })}
            >
              <Plus size={16} />
              <span>Add Member</span>
            </Button>

            <button
              type="button"
              disabled={isFetching}
              onClick={refresh}
              className="px-4 py-2.5 rounded-xl border border-black/25 bg-white hover:bg-slate-100 text-sm font-semibold text-black inline-flex items-center gap-1.5 shadow-2xs transition"
            >
              <RefreshCw
                size={15}
                className={isFetching ? "animate-spin" : ""}
              />
              <span>Refresh</span>
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              size={16}
              className="text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              value={reqSearch}
              onChange={(e) => {
                setReqSearch(e.target.value);
                setReqPage(1);
              }}
              placeholder="Search name, phone, branch..."
              className="!pl-10 text-sm"
            />
          </div>
        </div>

        <div className="shrink-0 px-4 sm:px-5 py-3 border-b border-gray-300 bg-white flex items-center gap-2 overflow-x-auto">
          {statusTabs.map((t) => {
            const count =
              t.key === "all"
                ? requests.length
                : requests.filter((r) => r?.status === t.key).length;
            const active = reqTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  setReqTab(t.key);
                  setReqPage(1);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition flex items-center gap-2 ${
                  active
                    ? "bg-black text-white shadow-xs"
                    : "bg-slate-100 text-black hover:bg-slate-200/75"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-bold tabular-nums ${
                    active ? "bg-[#2563EB] text-white" : "bg-white text-black"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 min-h-0 overflow-auto flex flex-col">
          <table className="w-full">
            <thead className="sticky top-0 z-10">
              <tr>
                <th>Applicant</th>
                <th>Branch</th>
                <th>Submitted Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            {pagedRequests.length > 0 && (
              <tbody>
                {pagedRequests.map((r) => {
                  const isApproved = r?.status === "approved";
                  const adminBlocked = !superuser && r?.status !== "pending";
                  const reviewReadOnly = isApproved || adminBlocked;
                  return (
                    <tr
                      key={r.id}
                      className="bg-white hover:bg-slate-100 transition-colors"
                    >
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar src={r?.profile?.photo} size="sm" />
                          <div>
                            <p className="font-bold text-black text-sm">
                              {fullName(r?.profile)}
                            </p>
                            <p className="text-xs text-black tabular-nums">
                              {r?.profile?.phone || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-gray-300 text-black font-semibold text-xs">
                          {getBranchLabel(r?.profile?.branch)}
                        </span>
                      </td>
                      <td className="text-black tabular-nums whitespace-nowrap">
                        {formatDateSafe(r?.createdAt, true)}
                      </td>
                      <td>
                        <div className="flex flex-col items-start gap-1">
                          <StatusBadge value={r?.status} />
                          {r?.cardNumber && (
                            <span className="text-xs font-bold text-black tabular-nums">
                              {r.cardNumber}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <IconButton
                            icon={
                              reviewReadOnly ? (
                                <Eye size={15} />
                              ) : (
                                <Pencil size={15} />
                              )
                            }
                            tooltip={
                              reviewReadOnly ? "View Details" : "Review & Edit"
                            }
                            tone="default"
                            onClick={() => setModal({ kind: "review", row: r })}
                          />

                          <IconButton
                            icon={<CheckSquare size={15} />}
                            tooltip="Update Status"
                            tone="brand"
                            disabled={isApproved || adminBlocked}
                            onClick={() => {
                              setDecision(
                                r?.status === "rejected" ? "reopen" : "approve",
                              );
                              setReason("");
                              setModal({ kind: "status", row: r });
                            }}
                          />

                          {isApproved && (
                            <IconButton
                              icon={<CreditCard size={15} />}
                              tooltip="View Card"
                              tone="brand"
                              onClick={() =>
                                setModal({
                                  kind: "card-view",
                                  card: {
                                    number: r.cardNumber,
                                    expiry: r.cardExpiry,
                                    issuedAt: r.cardIssuedAt,
                                    blocked: r.cardBlocked,
                                    profile: r.profile,
                                  },
                                })
                              }
                            />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            )}
          </table>
          {filteredRequests.length === 0 && (
            <div className="flex-1 flex items-center justify-center p-12 text-sm font-medium text-black">
              No member requests match your filter.
            </div>
          )}
        </div>

        <Pagination
          page={safeReqPage}
          pageSize={PAGE_SIZE}
          totalItems={filteredRequests.length}
          onPageChange={setReqPage}
        />
      </div>

      {modal?.kind === "new-member" && (
        <Modal
          title="Add Member Request"
          onClose={() => !busy && setModal(null)}
          footer={
            <Button
              type="submit"
              form="new-member-form"
              busy={busy}
              className="btn px-6"
            >
              Save
            </Button>
          }
        >
          <ProfileFormLayout
            formId="new-member-form"
            mode="member"
            requirePhoto
            onSave={(f) =>
              submitMutation("requests", f, "Member request created")
            }
          />
        </Modal>
      )}

      {modal?.kind === "review" &&
        modal.row &&
        (() => {
          const reviewReadOnly =
            modal.row.status === "approved" ||
            (!superuser && modal.row.status !== "pending");
          return (
            <Modal
              title={
                modal.row.status === "approved"
                  ? "Member Application (Approved)"
                  : reviewReadOnly
                    ? "Member Application (View Only)"
                    : "Review & Edit Member Request"
              }
              onClose={() => !busy && setModal(null)}
              footer={
                !reviewReadOnly ? (
                  <Button
                    type="submit"
                    form="review-member-form"
                    busy={busy}
                    className="btn px-6"
                  >
                    Save
                  </Button>
                ) : undefined
              }
            >
              <ProfileFormLayout
                formId="review-member-form"
                mode="member"
                readOnly={reviewReadOnly}
                initial={modal.row.profile}
                datesInfo={[
                  { label: "Submitted", value: modal.row.createdAt },
                  {
                    label: "Admin Reviewed",
                    value: modal.row.adminReviewedAt,
                  },
                  {
                    label: "Superadmin Approved",
                    value: modal.row.superadminApprovedAt,
                  },
                  { label: "Rejected", value: modal.row.rejectedAt },
                ]}
                onSave={async (f) => {
                  f.set("version", String(modal.row.version ?? 0));
                  await submitMutation(
                    `requests/${modal.row.id}/edit`,
                    f,
                    "Member details updated",
                  );
                }}
              />
            </Modal>
          );
        })()}

      {modal?.kind === "status" && modal.row && (
        <Modal
          title="Update Request Status"
          onClose={() => !busy && setModal(null)}
          footer={
            <Button
              type="submit"
              form="update-status-form"
              busy={busy}
              className="btn px-6"
            >
              Save
            </Button>
          }
        >
          <ProfileFormLayout
            formId="read-only-status-preview"
            mode="member"
            readOnly
            initial={modal.row.profile}
            datesInfo={[
              { label: "Submitted", value: modal.row.createdAt },
              { label: "Admin Reviewed", value: modal.row.adminReviewedAt },
              { label: "Rejected", value: modal.row.rejectedAt },
            ]}
          />

          <form
            id="update-status-form"
            className="mt-6 pt-5 border-t border-gray-300 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (
                (decision === "reject" || decision === "reopen") &&
                !reason.trim()
              ) {
                toast.error("Please enter a reason message");
                return;
              }
              await submitMutation(
                `requests/${modal.row.id}/${decision}`,
                { reason: reason.trim() },
                decision === "approve"
                  ? "Request approved"
                  : decision === "reject"
                    ? "Request rejected"
                    : "Request reopened",
              );
            }}
          >
            <div>
              <span className="label">Select Decision</span>
              <div className="flex flex-wrap gap-3">
                {modal.row.status !== "rejected" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setDecision("approve")}
                      className={`px-5 py-2.5 rounded-xl border text-sm font-bold transition ${
                        decision === "approve"
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                          : "bg-white text-black border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => setDecision("reject")}
                      className={`px-5 py-2.5 rounded-xl border text-sm font-bold transition ${
                        decision === "reject"
                          ? "bg-red-600 text-white border-red-600 shadow-xs"
                          : "bg-white text-black border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  superuser && (
                    <button
                      type="button"
                      onClick={() => setDecision("reopen")}
                      className="px-5 py-2.5 rounded-xl border bg-black text-white border-black text-sm font-bold"
                    >
                      Reopen Request
                    </button>
                  )
                )}
              </div>
            </div>

            {(decision === "reject" || decision === "reopen") && (
              <div>
                <label className="label">
                  {decision === "reject"
                    ? "Rejection Message"
                    : "Reopen Reason"}
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  placeholder="Enter reason message..."
                  className="h-24 resize-none"
                />
              </div>
            )}
          </form>
        </Modal>
      )}

      {modal?.kind === "card-view" && modal.card && (
        <CardViewModal
          card={modal.card}
          busy={busy}
          setBusy={setBusy}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
