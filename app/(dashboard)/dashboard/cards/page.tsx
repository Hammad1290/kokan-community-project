"use client";

import { useMemo, useState } from "react";
import {
  Ban,
  Check,
  Copy,
  CreditCard,
  Eye,
  RotateCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  Avatar,
  IconButton,
  Modal,
  Pagination,
  ProfileFormLayout,
  formatDateSafe,
} from "@/components/dashboard/ui";
import { useDashboard } from "@/components/dashboard/DashboardContext";
import {
  CardViewModal,
  fullName,
  getCardStatus,
} from "@/components/dashboard/shared";
import { getBranchLabel } from "@/lib/dashboard/config";
import type { IssuedCard } from "@/lib/dashboard/types";

type CardsModal =
  | { kind: "card-view"; card: IssuedCard }
  | { kind: "card-details"; card: IssuedCard }
  | null;

const PAGE_SIZE = 10;

function getStatusStyles(status: string) {
  const s = String(status || "").toLowerCase();
  if (s === "active") {
    return {
      dot: "bg-emerald-500",
      text: "text-emerald-700",
      rowBorder: "border-l-emerald-500",
      label: "Active",
    };
  }
  if (s === "blocked") {
    return {
      dot: "bg-rose-500",
      text: "text-rose-600",
      rowBorder: "border-l-rose-500",
      label: "Blocked",
    };
  }
  if (s === "expired") {
    return {
      dot: "bg-amber-500",
      text: "text-amber-700",
      rowBorder: "border-l-amber-500",
      label: "Expired",
    };
  }
  return {
    dot: "bg-slate-400",
    text: "text-slate-600",
    rowBorder: "border-l-slate-300",
    label: status || "Unknown",
  };
}

/**
 * Issued Cards Registry Page (`/dashboard/cards`).
 */
export default function CardsPage() {
  const { data, superuser, busy, setBusy, runMutation, confirm } =
    useDashboard();

  const cards = data.cards;
  const [cardSearch, setCardSearch] = useState("");
  const [cardPage, setCardPage] = useState(1);
  const [modal, setModal] = useState<CardsModal>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, num?: string) => {
    if (!num) return;
    navigator.clipboard.writeText(num.split("-")[1]);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  const filteredCards = useMemo(() => {
    const q = cardSearch.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((c) => {
      const person = fullName(c?.profile).toLowerCase();
      const num = String(c?.number || "").toLowerCase();
      const phone = String(c?.profile?.phone || "").toLowerCase();
      const branch = getBranchLabel(c?.profile?.branch).toLowerCase();
      return (
        person.includes(q) ||
        num.includes(q) ||
        phone.includes(q) ||
        branch.includes(q)
      );
    });
  }, [cards, cardSearch]);

  const safeCardPage = Math.min(
    cardPage,
    Math.max(1, Math.ceil(filteredCards.length / PAGE_SIZE)),
  );
  const pagedCards = useMemo(
    () =>
      filteredCards.slice(
        (safeCardPage - 1) * PAGE_SIZE,
        safeCardPage * PAGE_SIZE,
      ),
    [filteredCards, safeCardPage],
  );

  return (
    <>
      <div className="panel flex-1 min-h-0 flex flex-col overflow-hidden">
        <div className="shrink-0 p-4 sm:p-5 border-b border-gray-300 bg-white flex flex-wrap items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-black tabular-nums">
            Total Issued Cards: {filteredCards.length}
          </span>
          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className="text-black absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              value={cardSearch}
              onChange={(e) => {
                setCardSearch(e.target.value);
                setCardPage(1);
              }}
              placeholder="Search..."
              className="!pl-10 text-sm"
            />
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-x-auto overflow-y-auto flex flex-col">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-3.5 whitespace-nowrap">Card Number</th>
                <th className="py-3 px-3.5 whitespace-nowrap">Member</th>
                <th className="py-3 px-3.5 whitespace-nowrap">Area</th>
                <th className="py-3 px-3.5 whitespace-nowrap">Expiry Date</th>
                <th className="py-3 px-3.5 whitespace-nowrap text-right">
                  Action
                </th>
              </tr>
            </thead>
            {pagedCards.length > 0 && (
              <tbody className="divide-y divide-slate-100">
                {pagedCards.map((c) => {
                  const cStatus = getCardStatus(c);
                  const statusUI = getStatusStyles(cStatus);
                  const memberName = fullName(c?.profile);
                  const isBlocked = Boolean(c?.blocked);
                  const isCopied = copiedId === c.id;

                  return (
                    <tr
                      key={c.id}
                      className={`bg-white hover:bg-slate-50/80 transition-colors `}
                    >
                      {/* Card Number + Copy Button Only */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
                          <span className="font-mono font-bold text-xs text-slate-900 tabular-nums">
                            {c?.number || "—"}
                          </span>
                          {c?.number && (
                            <button
                              type="button"
                              onClick={() => handleCopy(c.id, c.number)}
                              title={isCopied ? "Copied!" : "Copy Card Number"}
                              className="text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                            >
                              {isCopied ? (
                                <Check size={13} className="text-emerald-600" />
                              ) : (
                                <Copy size={13} />
                              )}
                            </button>
                          )}
                        </div>
                      </td>

                      {/* Member with Status Dot on Avatar */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <div className="relative shrink-0">
                            <Avatar src={c?.profile?.photo} size="sm" />
                            <span
                              title={statusUI.label}
                              className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${statusUI.dot}`}
                            />
                          </div>
                          <div className="leading-tight">
                            <p className="font-semibold text-slate-900 text-sm whitespace-nowrap">
                              {memberName}
                            </p>
                            <p className="text-xs text-black tabular-nums mt-0.5 whitespace-nowrap">
                              {c?.profile?.phone || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Area */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-medium text-xs whitespace-nowrap">
                          {getBranchLabel(c?.profile?.branch)}
                        </span>
                      </td>

                      {/* Expiry Date + Inline Status Text */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="leading-tight">
                          <p className="text-sm font-medium text-slate-700 tabular-nums whitespace-nowrap">
                            {formatDateSafe(c?.expiry, false)}
                          </p>
                          <p
                            className={`text-[11px] font-semibold mt-0.5 flex items-center gap-1 whitespace-nowrap ${statusUI.text}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${statusUI.dot}`}
                            />
                            {statusUI.label}
                          </p>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <IconButton
                            icon={<CreditCard size={18} />}
                            tooltip="View Card"
                            tone="brand"
                            onClick={() =>
                              setModal({ kind: "card-view", card: c })
                            }
                          />
                          <IconButton
                            icon={<Eye size={18} />}
                            tooltip="View Details"
                            tone="default"
                            onClick={() =>
                              setModal({ kind: "card-details", card: c })
                            }
                          />
                          {superuser && (
                            <>
                              <IconButton
                                icon={
                                  isBlocked ? (
                                    <ShieldCheck size={16} />
                                  ) : (
                                    <Ban size={15} />
                                  )
                                }
                                tooltip={
                                  isBlocked ? "Unblock Card" : "Block Card"
                                }
                                tone={isBlocked ? "brand" : "danger"}
                                onClick={() =>
                                  confirm({
                                    title: isBlocked
                                      ? "Unblock Membership Card"
                                      : "Block Membership Card",
                                    message: `Are you sure you want to ${
                                      isBlocked ? "unblock" : "block"
                                    } "${memberName}" card?`,
                                    confirmTone: isBlocked ? "brand" : "danger",
                                    onConfirm: () =>
                                      runMutation(
                                        `cards/${c.id}/${
                                          isBlocked ? "unblock" : "block"
                                        }`,
                                        {},
                                        isBlocked
                                          ? "Card unblocked successfully"
                                          : "Card blocked successfully",
                                      ),
                                  })
                                }
                              />
                              <IconButton
                                icon={<RotateCw size={18} />}
                                tooltip="Renew Card"
                                tone="amber"
                                onClick={() =>
                                  confirm({
                                    title: "Renew Membership Card",
                                    message: `Are you sure you want to renew "${memberName}" card?`,
                                    confirmTone: "brand",
                                    onConfirm: () =>
                                      runMutation(
                                        `cards/${c.id}/renew`,
                                        {},
                                        "Card renewed successfully",
                                      ),
                                  })
                                }
                              />
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            )}
          </table>
          {filteredCards.length === 0 && (
            <div className="flex-1 flex items-center justify-center p-12 text-sm font-medium text-black">
              No issued cards found.
            </div>
          )}
        </div>

        <Pagination
          page={safeCardPage}
          pageSize={PAGE_SIZE}
          totalItems={filteredCards.length}
          onPageChange={setCardPage}
        />
      </div>

      {modal?.kind === "card-view" && modal.card && (
        <CardViewModal
          card={modal.card}
          busy={busy}
          setBusy={setBusy}
          onClose={() => setModal(null)}
        />
      )}

      {modal?.kind === "card-details" && modal.card && (
        <Modal title="Member Card Details" onClose={() => setModal(null)}>
          <ProfileFormLayout
            formId="card-details-view"
            mode="member"
            readOnly
            initial={modal.card.profile}
            datesInfo={[
              {
                label: "Card Number",
                value: modal.card.number,
                isDate: false,
              },
              { label: "Issued Date", value: modal.card.issuedAt },
              { label: "Expiry Date", value: modal.card.expiry },
              { label: "Renewed Date", value: modal.card.renewedAt },
              { label: "Blocked Date", value: modal.card.blockedAt },
            ]}
          />
        </Modal>
      )}
    </>
  );
}