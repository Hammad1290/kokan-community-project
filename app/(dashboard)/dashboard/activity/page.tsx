"use client";

import { useMemo, useState } from "react";
import { Eye, RefreshCw, Search } from "lucide-react";
import { IconButton, Modal, Pagination, formatDateSafe } from "@/components/dashboard/ui";
import { useDashboard } from "@/components/dashboard/DashboardContext";
import type { ActivityLog } from "@/lib/dashboard/types";

const PAGE_SIZE = 10;

/**
 * Activity Logs Page (`/dashboard/activity`, superadmin only).
 */
export default function ActivityPage() {
  const { data, superuser, isFetching, refresh } = useDashboard();
  const [activitySearch, setActivitySearch] = useState("");
  const [activityPage, setActivityPage] = useState(1);
  const [detailRow, setDetailRow] = useState<ActivityLog | null>(null);

  const activity = data.activity;

  const filteredActivity = useMemo(() => {
    const q = activitySearch.trim().toLowerCase();
    if (!q) return activity;
    return activity.filter((act) => {
      const username = String(act?.actorUsername || "").toLowerCase();
      const actorName = String(act?.actorName || "").toLowerCase();
      const action = String(act?.action || "").toLowerCase();
      const target = String(act?.targetLabel || "").toLowerCase();
      const reasonText = String(act?.reason || "").toLowerCase();
      const dateStr = formatDateSafe(act?.createdAt, true).toLowerCase();
      return (
        username.includes(q) ||
        actorName.includes(q) ||
        action.includes(q) ||
        target.includes(q) ||
        reasonText.includes(q) ||
        dateStr.includes(q)
      );
    });
  }, [activity, activitySearch]);

  const safeActivityPage = Math.min(
    activityPage,
    Math.max(1, Math.ceil(filteredActivity.length / PAGE_SIZE)),
  );
  const pagedActivity = useMemo(
    () =>
      filteredActivity.slice(
        (safeActivityPage - 1) * PAGE_SIZE,
        safeActivityPage * PAGE_SIZE,
      ),
    [filteredActivity, safeActivityPage],
  );

  if (!superuser) {
    return (
      <div className="panel p-8 text-center text-base font-semibold text-red-600">
        Access denied.
      </div>
    );
  }

  return (
    <>
      <div className="panel flex-1 min-h-0 flex flex-col overflow-hidden">
        <div className="shrink-0 p-4 sm:p-5 border-b border-gray-300 bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="px-3.5 py-1.5 rounded-lg bg-black text-white text-xs font-bold tabular-nums">
              {filteredActivity.length} Activity Logs
            </span>
            <button
              type="button"
              disabled={isFetching}
              onClick={refresh}
              className="px-4 py-2 rounded-xl border border-black/25 bg-white hover:bg-slate-100 text-sm font-semibold text-black inline-flex items-center gap-1.5 shadow-2xs transition"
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
              value={activitySearch}
              onChange={(e) => {
                setActivitySearch(e.target.value);
                setActivityPage(1);
              }}
              placeholder="Search date, name, username, action..."
              className="!pl-10 text-sm"
            />
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-auto flex flex-col">
          <table className="w-full">
            <thead className="sticky top-0 z-10">
              <tr>
                <th>Username</th>
                <th>Action Performed</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            {pagedActivity.length > 0 && (
              <tbody>
                {pagedActivity.map((actItem) => (
                  <tr
                    key={actItem.id}
                    className="bg-white hover:bg-slate-100 transition-colors"
                  >
                    <td className="font-bold text-black">
                      {actItem?.actorUsername || "—"}
                    </td>
                    <td className="font-semibold text-black">
                      {actItem?.action || "—"}
                    </td>
                    <td className="text-black tabular-nums whitespace-nowrap">
                      {formatDateSafe(actItem?.createdAt, true)}
                    </td>
                    <td>
                      <IconButton
                        icon={<Eye size={15} />}
                        tooltip="View"
                        tone="default"
                        onClick={() => setDetailRow(actItem)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
          {filteredActivity.length === 0 && (
            <div className="flex-1 flex items-center justify-center p-12 text-sm font-medium text-black">
              No activity logs found.
            </div>
          )}
        </div>

        <Pagination
          page={safeActivityPage}
          pageSize={PAGE_SIZE}
          totalItems={filteredActivity.length}
          onPageChange={setActivityPage}
        />
      </div>

      {detailRow && (
        <Modal
          title="Activity Log Details"
          maxWidth="max-w-xl"
          onClose={() => setDetailRow(null)}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 cursor-not-allowed">
            <label className="block cursor-not-allowed">
              <span className="label">Performed By (Name)</span>
              <input
                value={detailRow.actorName || detailRow.actorUsername || "—"}
                readOnly
                disabled
              />
            </label>

            <label className="block cursor-not-allowed">
              <span className="label">Actor Username</span>
              <input
                value={detailRow.actorUsername || "—"}
                readOnly
                disabled
              />
            </label>

            <label className="block cursor-not-allowed">
              <span className="label">Action Performed</span>
              <input value={detailRow.action || "—"} readOnly disabled />
            </label>

            <label className="block cursor-not-allowed">
              <span className="label">Date &amp; Time</span>
              <input
                value={formatDateSafe(detailRow.createdAt, true)}
                readOnly
                disabled
              />
            </label>

            <label className="block sm:col-span-2 cursor-not-allowed">
              <span className="label">Target Member / Admin</span>
              <input value={detailRow.targetLabel || "—"} readOnly disabled />
            </label>

            {(detailRow.reason ||
              String(detailRow.action || "")
                .toLowerCase()
                .includes("reject")) && (
              <label className="block sm:col-span-2 cursor-not-allowed">
                <span className="label">Reason</span>
                <textarea
                  value={detailRow.reason || "—"}
                  readOnly
                  disabled
                  className="h-24 resize-none"
                />
              </label>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
