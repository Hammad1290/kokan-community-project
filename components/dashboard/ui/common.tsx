"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  UserRound,
  X,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export function PortalLoader({
  size = "md",
  tone = "brand",
}: {
  size?: "sm" | "md" | "lg";
  tone?: "brand" | "white";
}) {
  const dims =
    size === "sm"
      ? "w-4 h-4 border-2"
      : size === "lg"
        ? "w-9 h-9 border-[3px]"
        : "w-6 h-6 border-[2.5px]";

  const colors =
    tone === "white"
      ? "border-white/30 border-t-white border-r-white/80"
      : "border-[#BFDBFE] border-t-[#2563EB] border-r-[#1D4ED8]";

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block rounded-full animate-spin shrink-0 ${dims} ${colors}`}
    />
  );
}

export function formatDateSafe(v?: string | null, withTime = true): string {
  if (!v) return "—";

  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "—";

  const pad = (n: number) => String(n).padStart(2, "0");

  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());

  if (!withTime) {
    return `${yyyy}-${mm}-${dd}`;
  }

  const h24 = d.getHours();
  const period = h24 >= 12 ? "PM" : "AM";
  const hh = pad(h24 % 12 || 12);
  const min = pad(d.getMinutes());
  const sec = pad(d.getSeconds());

  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${sec} ${period}`;
}
export function Button({
  busy,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      {...props}
      disabled={busy || props.disabled}
      className={props.className || "btn"}
    >
      {busy && <PortalLoader size="sm" tone="white" />}
      {children}
    </button>
  );
}

export function Avatar({
  src,
  size = "md",
}: {
  src?: string | null;
  size?: "sm" | "md" | "lg";
}) {
  const cls =
    size === "sm"
      ? "w-10 h-10 rounded-xl"
      : size === "lg"
        ? "w-16 h-16 rounded-lg"
        : "w-11 h-11 rounded-xl";

  return src ? (
    <img
      src={src}
      alt="Profile"
      className={`${cls} object-cover border border-black/15 shadow-2xs shrink-0 bg-white`}
    />
  ) : (
    <div
      className={`${cls} bg-[#EFF6FF] text-[#1D4ED8] border border-[#2563EB]/35 flex items-center justify-center shrink-0`}
    >
      <UserRound size={size === "sm" ? 18 : 22} />
    </div>
  );
}

// export function IconButton({
//   icon,
//   tooltip,
//   onClick,
//   disabled = false,
//   tone = "default",
// }: {
//   icon: React.ReactNode;
//   tooltip: string;
//   onClick?: () => void;
//   disabled?: boolean;
//   tone?: "default" | "brand" | "danger" | "amber";
// }) {
//   const btnRef = useRef<HTMLButtonElement>(null);
//   const [tipPos, setTipPos] = useState<{
//     x: number;
//     y: number;
//     placement: "top" | "bottom";
//   } | null>(null);

//   const toneClasses =
//     tone === "brand"
//       ? "border-[#00B56C]/40 bg-[#E6F8F0] text-[#009458] hover:bg-[#00B56C] hover:text-white hover:border-[#00B56C]"
//       : tone === "danger"
//         ? "border-red-300 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600"
//         : tone === "amber"
//           ? "border-black/20 bg-white text-black hover:bg-[#00B56C] hover:text-white hover:border-[#00B56C]"
//           : "border-black/20 bg-white text-black hover:bg-black hover:text-white hover:border-black";

//   const showTip = () => {
//     const el = btnRef.current;
//     if (!el) return;
//     const rect = el.getBoundingClientRect();
//     const placement = rect.top < 52 ? "bottom" : "top";
//     setTipPos({
//       x: rect.left + rect.width / 2,
//       y: placement === "top" ? rect.top - 10 : rect.bottom + 10,
//       placement,
//     });
//   };

//   const hideTip = () => setTipPos(null);

//   useEffect(() => {
//     if (!tipPos) return;
//     const onScrollOrResize = () => setTipPos(null);
//     window.addEventListener("scroll", onScrollOrResize, true);
//     window.addEventListener("resize", onScrollOrResize);
//     return () => {
//       window.removeEventListener("scroll", onScrollOrResize, true);
//       window.removeEventListener("resize", onScrollOrResize);
//     };
//   }, [tipPos]);

//   return (
//     <div
//       className="relative inline-flex"
//       onMouseEnter={showTip}
//       onMouseLeave={hideTip}
//     >
//       <button
//         ref={btnRef}
//         type="button"
//         disabled={disabled}
//         onClick={onClick}
//         onFocus={showTip}
//         onBlur={hideTip}
//         aria-label={tooltip}
//         className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-150 shadow-2xs ${
//           disabled
//             ? "border-gray-300 text-slate-300 bg-slate-50 cursor-not-allowed"
//             : toneClasses
//         }`}
//       >
//         {icon}
//       </button>
//       {tipPos &&
//         typeof document !== "undefined" &&
//         createPortal(
//           <div
//             role="tooltip"
//             style={{
//               position: "fixed",
//               left: tipPos.x,
//               top: tipPos.y,
//               transform:
//                 tipPos.placement === "top"
//                   ? "translate(-50%, -100%)"
//                   : "translate(-50%, 0)",
//               zIndex: 9999,
//             }}
//             className="pointer-events-none"
//           >
//             <div className="relative px-2.5 py-1.5 rounded-lg bg-black text-white text-[11px] font-medium whitespace-nowrap shadow-lg">
//               {tooltip}
//               <span
//                 className={`absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-black rotate-45 ${
//                   tipPos.placement === "top" ? "-bottom-1" : "-top-1"
//                 }`}
//               />
//             </div>
//           </div>,
//           document.body,
//         )}
//     </div>
//   );
// }



export function IconButton({
  icon,
  tooltip,
  onClick,
  disabled = false,
  tone = "default",
}: {
  icon: React.ReactNode;
  tooltip: string;
  onClick?: () => void;
  disabled?: boolean;
  tone?: "default" | "brand" | "danger" | "amber";
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [tipPos, setTipPos] = useState<{
    x: number;
    y: number;
    placement: "top" | "bottom";
  } | null>(null);

  const hoverColor =
    tone === "brand"
      ? "hover:text-[#2563EB]"
      : tone === "danger"
        ? "hover:text-red-600"
        : tone === "amber"
          ? "hover:text-amber-500"
          : "hover:text-black";

  const showTip = () => {
    const el = btnRef.current;
    if (!el || disabled) return;

    const rect = el.getBoundingClientRect();
    const placement = rect.top < 52 ? "bottom" : "top";

    setTipPos({
      x: rect.left + rect.width / 2,
      y: placement === "top" ? rect.top - 10 : rect.bottom + 10,
      placement,
    });
  };

  const hideTip = () => setTipPos(null);

  useEffect(() => {
    if (!tipPos) return;

    const onScrollOrResize = () => setTipPos(null);

    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [tipPos]);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={showTip}
      onMouseLeave={hideTip}
    >
      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        onClick={onClick}
        onFocus={showTip}
        onBlur={hideTip}
        aria-label={tooltip}
        className={`w-9 h-9 inline-flex items-center justify-center
          rounded-md border-0 bg-transparent shadow-none
          transition-colors duration-150
          ${
            disabled
              ? "text-slate-300 cursor-not-allowed"
              : `text-slate-500 cursor-pointer ${hoverColor}`
          }`}
      >
        {icon}
      </button>

      {tipPos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            style={{
              position: "fixed",
              left: tipPos.x,
              top: tipPos.y,
              transform:
                tipPos.placement === "top"
                  ? "translate(-50%, -100%)"
                  : "translate(-50%, 0)",
              zIndex: 9999,
            }}
            className="pointer-events-none"
          >
            <div className="relative px-2.5 py-1.5 rounded-lg bg-black text-white text-[13px] font-medium whitespace-nowrap shadow-lg">
              {tooltip}
              <span
                className={`absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-black rotate-45 ${
                  tipPos.placement === "top" ? "-bottom-1" : "-top-1"
                }`}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}


export function Modal({
  title,
  onClose,
  footer,
  maxWidth = "max-w-4xl",
  children,
}: {
  title: string;
  onClose: () => void;
  footer?: React.ReactNode;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        className={`bg-white  rounded-lg shadow-elevated w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden`}
      >
        <div className="shrink-0 bg-black text-white px-2 py-2 flex items-center justify-between border-b border-black">
          <div className="w-8" />
          <h3 className="text-base font-bold text-center flex-1 truncate px-2 tracking-tight">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white hover:bg-red-600 hover:text-white transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-white">
          {children}
        </div>

        {footer !== undefined && (
          <div className="shrink-0 bg-white border-t border-gray-300 px-3 py-2 flex items-center justify-end gap-2.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function ConfirmModal({
  title,
  message,
  busy = false,
  confirmLabel = "Yes",
  cancelLabel = "No",
  confirmTone = "danger",
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  busy?: boolean;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmTone?: "danger" | "brand";
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <Modal
      title={title}
      maxWidth="max-w-md"
      onClose={onCancel}
      footer={
        <>
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl border border-black/25 bg-white hover:bg-black hover:text-white text-sm font-semibold text-black transition"
          >
            {cancelLabel}
          </button>
          <Button
            type="button"
            busy={busy}
            onClick={onConfirm}
            className={
              confirmTone === "brand"
                ? "btn px-6 py-2.5 text-sm"
                : "px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-xs transition"
            }
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-start text-left py-2 gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 ${
              confirmTone === "brand"
                ? "bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8]"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            <AlertTriangle size={20} />
          </div>
          <h4 className="text-base font-bold text-black">Confirm Update</h4>
        </div>
        <p className="text-sm sm:text-base font-medium text-black leading-relaxed">
          {message}
        </p>
      </div>
    </Modal>
  );
}

export const unifiedSelectStyles = {
  container: (base: any, state: any) => ({
    ...base,
    cursor: state.isDisabled ? "not-allowed" : "default",
  }),
  control: (base: any, state: any) => ({
    ...base,
    borderRadius: "0.75rem",
    borderColor: state.isFocused ? "#2563EB" : "#D1D5DB",
    boxShadow: state.isFocused ? "0 0 0 3px rgba(37, 99, 235, 0.18)" : "none",
    minHeight: "46px",
    fontSize: "0.9375rem",
    color: "#000000",
    backgroundColor: "#FFFFFF",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    pointerEvents: state.isDisabled ? "auto" : base.pointerEvents,
    "&:hover": {
      borderColor: state.isDisabled
        ? "#CBD5E1"
        : state.isFocused
          ? "#2563EB"
          : "#94A3B8",
    },
  }),
  valueContainer: (base: any, state: any) => ({
    ...base,
    cursor: state.isDisabled ? "not-allowed" : "pointer",
  }),
  indicatorsContainer: (base: any, state: any) => ({
    ...base,
    cursor: state.isDisabled ? "not-allowed" : "pointer",
  }),
  singleValue: (base: any) => ({
    ...base,
    color: "#000000",
  }),
  placeholder: (base: any) => ({
    ...base,
    color: "#374151",
  }),
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#2563EB"
      : state.isFocused
        ? "#EFF6FF"
        : "#FFFFFF",
    color: state.isSelected ? "#FFFFFF" : "#000000",
    fontSize: "0.9375rem",
  }),
  menu: (base: any) => ({
    ...base,
    borderRadius: "0.75rem",
    zIndex: 60,
    fontSize: "0.9375rem",
    boxShadow: "0 12px 30px rgba(0, 0, 0, 0.14)",
  }),
};

export function Pagination({
  page,
  pageSize = 10,
  totalItems,
  onPageChange,
}: {
  page: number;
  pageSize?: number;
  totalItems: number;
  onPageChange: (nextPage: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(totalItems, safePage * pageSize);

  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (safePage > 3) pages.push("...");
    const winStart = Math.max(2, safePage - 1);
    const winEnd = Math.min(totalPages - 1, safePage + 1);
    for (let i = winStart; i <= winEnd; i++) pages.push(i);
    if (safePage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <div className="shrink-0 px-4 sm:px-5 py-3 border-t border-gray-300 bg-white flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs font-medium text-slate-600 tabular-nums">
        Showing <strong className="text-black">{start}</strong>–
        <strong className="text-black">{end}</strong> of{" "}
        <strong className="text-black">{totalItems}</strong>
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className="px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-slate-100 text-xs font-semibold text-black inline-flex items-center gap-1 transition"
        >
          <ChevronLeft size={14} />
          <span>Prev</span>
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 text-xs font-bold text-slate-400"
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`min-w-8 h-8 px-2 rounded-lg text-xs font-bold tabular-nums transition ${
                p === safePage
                  ? "bg-[#2563EB] text-white shadow-2xs"
                  : "border border-gray-300 bg-white text-black hover:bg-slate-100"
              }`}
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className="px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-slate-100 text-xs font-semibold text-black inline-flex items-center gap-1 transition"
        >
          <span>Next</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
