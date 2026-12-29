"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { LogOut, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import {
  Avatar,
  Button,
  ConfirmModal,
  IconButton,
  PortalLoader,
} from "@/components/dashboard/ui";
import { callApi } from "@/lib/dashboard/api";
import type { DashboardData, PortalSettings } from "@/lib/dashboard/types";
import { fullName, navItems } from "./shared";

/**
 * Confirmation dialog payload passed by any dashboard tab page.
 */
export interface ConfirmDialogState {
  title: string;
  message: string;
  confirmTone?: "danger" | "brand";
  onConfirm: () => Promise<void>;
}

interface DashboardContextValue {
  data: DashboardData;
  superuser: boolean;
  isFetching: boolean;
  busy: boolean;
  setBusy: (v: boolean) => void;
  refresh: () => void;
  runMutation: (
    path: string,
    body: unknown,
    successMsg?: string,
  ) => Promise<void>;
  confirm: (state: ConfirmDialogState) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

const DEFAULT_SETTINGS: PortalSettings = {
  requireSuperadminApproval: true,
  allowPublicApplications: true,
  defaultCardValidityYears: 1,
  cardNumberPrefix: "KCP",
  updatedBy: null,
};

/**
 * Hook consumed by every dashboard tab page (`/dashboard`, `/dashboard/requests`, etc.)
 * to access shared preloaded data and mutation helpers without re-fetching.
 */
export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used inside DashboardShell");
  }
  return ctx;
}

/**
 * Shared Dashboard Layout Shell:
 * - Calls GET `/api/dashboard` once on mount and caches all tabs' data in React Query.
 * - Renders the fixed staff sidebar and wraps whichever tab page route is active.
 */
export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const qc = useQueryClient();

  const activeKey =
    pathname === "/dashboard"
      ? "overview"
      : pathname.replace(/^\/dashboard\//, "").split("/")[0] || "overview";

  const dashboard = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => callApi<DashboardData>("dashboard"),
  });

  const [confirmState, setConfirmState] = useState<ConfirmDialogState | null>(
    null,
  );
  const [busy, setBusy] = useState(false);

  const me = dashboard.data?.me;
  const superuser = me?.role === "superadmin";

  useEffect(() => {
    if (!me?.expires) return;
    const ms = Math.max(0, new Date(me.expires).getTime() - Date.now());
    const timer = setTimeout(() => location.assign("/login"), ms);
    return () => clearTimeout(timer);
  }, [me?.expires]);

  useEffect(() => {
    setConfirmState(null);
  }, [pathname]);

  async function runMutation(
    path: string,
    body: unknown,
    successMsg = "Saved successfully",
  ) {
    setBusy(true);
    try {
      await callApi(path, "POST", body);
      await qc.invalidateQueries({ queryKey: ["dashboard"] });
      setConfirmState(null);
      toast.success(successMsg);
    } catch (err) {
      toast.error((err as Error)?.message || "Operation failed");
      throw err;
    } finally {
      setBusy(false);
    }
  }

  const requests = Array.isArray(dashboard.data?.requests)
    ? dashboard.data.requests
    : [];
  const pendingBadgeCount = requests.filter(
    (r) => r?.status === "pending" || r?.status === "pending_superadmin",
  ).length;

  const normalizedData: DashboardData | null = dashboard.data
    ? {
        me: dashboard.data.me,
        requests,
        cards: Array.isArray(dashboard.data.cards) ? dashboard.data.cards : [],
        settings: dashboard.data.settings || DEFAULT_SETTINGS,
        admins: Array.isArray(dashboard.data.admins)
          ? dashboard.data.admins
          : [],
        activity: Array.isArray(dashboard.data.activity)
          ? dashboard.data.activity
          : [],
      }
    : null;

  return (
    <>
      <div className="min-[700px]:hidden min-h-screen grid place-items-center p-8 text-center">
        <div>
          <h1 className="font-bold text-xl text-black">Use a bigger screen</h1>
          <p className="mt-2 text-black">
            The staff portal requires a screen at least 700px wide.
          </p>
        </div>
      </div>

      <div className="hidden min-[700px]:flex flex-col min-h-screen h-screen overflow-hidden bg-[#F1F4F5]">
        {dashboard.isPending ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-white border border-[#BFDBFE] shadow-card flex items-center justify-center">
              <PortalLoader size="lg" />
            </div>
            <p className="text-sm font-semibold text-slate-700">
              Loading workspace data…
            </p>
          </div>
        ) : dashboard.isError || !normalizedData ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 gap-4">
            <p className="text-base text-red-600 font-semibold">
              {(dashboard.error as Error)?.message || "Unable to load session."}
            </p>
            <div className="flex gap-3">
              <Button onClick={() => dashboard.refetch()}>Retry</Button>
              <Link href="/login" className="secondary text-sm">
                Sign in again
              </Link>
            </div>
          </div>
        ) : (
          <DashboardContext.Provider
            value={{
              data: normalizedData,
              superuser,
              isFetching: dashboard.isFetching,
              busy,
              setBusy,
              refresh: () => dashboard.refetch(),
              runMutation,
              confirm: setConfirmState,
            }}
          >
            <div className="flex-1 min-h-0 overflow-y-auto flex">
              <main className="my-auto max-w-7xl w-full mx-auto px-5 py-8 flex gap-6 items-start">
                <aside className="w-64 shrink-0 rounded-lg bg-white text-black shadow-card overflow-hidden border border-gray-300">
                <div className="p-5 bg-white border-b border-gray-300">
                  <div className="flex flex-col items-center text-center gap-2">
                    <Avatar src={normalizedData.me?.profile?.photo} size="lg" />

                    <p className="text-sm font-bold text-black truncate max-w-full mt-1">
                      {fullName(normalizedData.me?.profile)}
                    </p>

                    <div className="flex items-center justify-center gap-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-black text-white text-[11px] font-extrabold uppercase tracking-wider">
                        {normalizedData.me?.role || "staff"}
                      </span>
                      <IconButton
                        icon={
                          <RefreshCw
                            size={14}
                            className={dashboard.isFetching ? "animate-spin" : ""}
                          />
                        }
                        tooltip="Refresh"
                        tone="brand"
                        disabled={dashboard.isFetching}
                        onClick={() => dashboard.refetch()}
                      />
                    </div>
                  </div>
                </div>

                <nav className="p-3 space-y-1.5">
                  {navItems
                    .filter((item) => superuser || !item.superOnly)
                    .map((item) => {
                      const Icon = item.icon;
                      const active = activeKey === item.key;
                      return (
                        <Link
                          key={item.key}
                          href={
                            item.key === "overview"
                              ? "/dashboard"
                              : `/dashboard/${item.key}`
                          }
                          className={`flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors ${
                            active
                              ? "bg-[#2563EB] text-white shadow-sm"
                              : "text-black hover:bg-slate-200/75"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon size={17} />
                            <span>{item.label}</span>
                          </span>
                          {item.key === "requests" && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-bold tabular-nums ${
                                active
                                  ? "bg-white text-black"
                                  : "bg-black text-white"
                              }`}
                            >
                              {pendingBadgeCount}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                </nav>

                <div className="p-3 border-t border-gray-300">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await callApi("auth/logout", "POST", {});
                        location.assign("/login");
                      } catch (err) {
                        toast.error((err as Error)?.message || "Logout failed");
                      }
                    }}
                    className="secondary w-full text-sm py-2.5"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </aside>

                <div className="flex-1 min-w-0 flex flex-col">
                  {children}
                </div>
              </main>
            </div>
          </DashboardContext.Provider>
        )}

        {confirmState && (
          <ConfirmModal
            title={confirmState.title}
            message={confirmState.message}
            confirmTone={confirmState.confirmTone}
            busy={busy}
            onConfirm={() => {
              void confirmState.onConfirm().catch(() => {});
            }}
            onCancel={() => !busy && setConfirmState(null)}
          />
        )}
      </div>
    </>
  );
}
