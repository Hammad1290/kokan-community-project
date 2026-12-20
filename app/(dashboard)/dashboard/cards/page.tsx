"use client";

import { useMemo, useState } from "react";
import {
  Ban,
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
  StatusBadge,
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

        <div className="flex-1 min-h-0 overflow-auto flex flex-col">
          <table className="w-full ">
            <thead className="sticky top-0 z-10">
              <tr>
                <th className="w-[140px]">Card Number</th>
                <th>Member</th>
                <th>Branch</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            {pagedCards.length > 0 && (
              <tbody>
                {pagedCards.map((c) => {
                  const cStatus = getCardStatus(c);
                  const memberName = fullName(c?.profile);
                  const isBlocked = Boolean(c?.blocked);
                  return (
                    <tr
                      key={c.id}
                      className="bg-white hover:bg-slate-100 transition-colors"
                    >
                      <td className="w-[140px] whitespace-nowrap">
                        <span className="inline-block w-[140px] text-center truncate px-3 py-1 rounded-lg bg-black text-white font-bold text-xs tabular-nums">
                          {c?.number || "—"}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar src={c?.profile?.photo} size="sm" />
                          <div>
                            <p className="font-bold text-black text-sm">
                              {memberName}
                            </p>
                            <p className="text-xs text-black tabular-nums">
                              {c?.profile?.phone || "—"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-gray-300 text-black font-semibold text-xs">
                          {getBranchLabel(c?.profile?.branch)}
                        </span>
                      </td>
                      <td className="text-black tabular-nums whitespace-nowrap">
                        {formatDateSafe(c?.expiry, false)}
                      </td>
                      <td>
                        <StatusBadge value={cStatus} />
                      </td>
                      <td>
                        <div className="flex items-center ">
                          <IconButton
                            icon={<CreditCard size={20} />}
                            tooltip="View Card"
                            tone="brand"
                            onClick={() =>
                              setModal({ kind: "card-view", card: c })
                            }
                          />
                          <IconButton
                            icon={<Eye size={20} />}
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
                                    <ShieldCheck size={17} />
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
                                icon={<RotateCw size={20} />}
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
