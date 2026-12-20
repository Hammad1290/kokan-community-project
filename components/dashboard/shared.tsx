"use client";

import {
  LayoutDashboard,
  ClipboardList,
  CreditCard,
  Users,
  Settings,
  History,
  UserRound,
  Download,
} from "lucide-react";
import toast from "react-hot-toast";
import { Button, Modal } from "@/components/dashboard/ui";
import {
  MemberCardView,
  downloadMemberCardPdf,
  type MemberCardData,
} from "@/components/dashboard/member-card";

/**
 * Sidebar menu links. `superOnly` hides superadmin-only pages from branch admins.
 */
export const navItems = [
  { key: "overview", label: "Dashboard Overview", icon: LayoutDashboard, superOnly: false },
  { key: "requests", label: "Member Requests", icon: ClipboardList, superOnly: false },
  { key: "cards", label: "Issued Cards Registry", icon: CreditCard, superOnly: false },
  { key: "admins", label: "Manage Admins", icon: Users, superOnly: true },
  { key: "activity", label: "Activity Logs", icon: History, superOnly: true },
  { key: "settings", label: "Settings", icon: Settings, superOnly: true },
  { key: "profile", label: "My Profile", icon: UserRound, superOnly: false },
] as const;

export const fullName = (
  p?: { fullName?: string; surName?: string } | null,
) => `${p?.fullName || ""} ${p?.surName || ""}`.trim() || "—";

export function getCardStatus(c: {
  blocked?: boolean;
  expiry?: string | null;
}): "blocked" | "expired" | "active" {
  if (c?.blocked) return "blocked";
  const exp = c?.expiry ? new Date(c.expiry).getTime() : 0;
  if (!exp || exp <= Date.now()) return "expired";
  return "active";
}

export function StatusBadge({ value }: { value?: string | null }) {
  const v = String(value || "unknown").toLowerCase();
  const isGreen = v === "approved" || v === "active" || v === "enabled";
  const isRed =
    v === "rejected" || v === "blocked" || v === "expired" || v === "disabled";
  const isIndigo = v === "pending_superadmin";

  const cls = isGreen
    ? "bg-emerald-50 text-emerald-700 border-emerald-500"
    : isRed
      ? "bg-red-50 text-red-700 border-red-300"
      : isIndigo
        ? "bg-indigo-50 text-indigo-700 border-indigo-300"
        : "bg-orange-50 text-orange-700 border-orange-300";

  const dot = isGreen
    ? "bg-emerald-600"
    : isRed
      ? "bg-red-600"
      : isIndigo
        ? "bg-indigo-600"
        : "bg-orange-500";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold border capitalize whitespace-nowrap ${cls}`}
    >
      <span className={`w-2 h-2 rounded-full ${dot}`} />
      <span>{v.replaceAll("_", " ")}</span>
    </span>
  );
}

/**
 * Reusable modal displaying front & back card faces with CR80 PDF export.
 */
export function CardViewModal({
  card,
  busy,
  setBusy,
  onClose,
}: {
  card: MemberCardData;
  busy: boolean;
  setBusy: (v: boolean) => void;
  onClose: () => void;
}) {
  return (
    <Modal
      title="Membership Card (Front & Back)"
      onClose={() => !busy && onClose()}
      footer={
        <Button
          type="button"
          busy={busy}
          className="btn px-6"
          onClick={async () => {
            setBusy(true);
            try {
              await downloadMemberCardPdf(card);
              toast.success("Card PDF downloaded");
            } catch (err) {
              toast.error((err as Error)?.message || "PDF export failed");
            } finally {
              setBusy(false);
            }
          }}
        >
          <Download size={16} />
          <span>Download PDF</span>
        </Button>
      }
    >
      <MemberCardView card={card} />
    </Modal>
  );
}
