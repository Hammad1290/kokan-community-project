"use client";

import React, { useMemo, useState } from "react";
import {
  Clock,
  FileUp,
  ShieldCheck,
  XCircle,
  Users,
  Ban,
  RefreshCw,
} from "lucide-react";
import { community } from "@/lib/dashboard/config";
import { IconButton } from "./ui";

interface OverviewChartsProps {
  requests: any[];
  cards: any[];
  admins?: any[];
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function OverviewCharts({
  requests = [],
  cards = [],
  admins = [],
  onRefresh,
  isRefreshing = false,
}: OverviewChartsProps) {
  const [hoveredSlice, setHoveredSlice] = useState<{
    label: string;
    count: number;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  const [hoveredBranch, setHoveredBranch] = useState<string | null>(null);

  const stats = useMemo(() => {
    const pendingReview = requests.filter(
      (r) => r?.status === "pending",
    ).length;
    const superadminQueue = requests.filter(
      (r) => r?.status === "pending_superadmin",
    ).length;
    const approved = requests.filter((r) => r?.status === "approved").length;
    const rejected = requests.filter((r) => r?.status === "rejected").length;
    const activeAdmins = admins.filter((a) => a?.enabled !== false).length;

    const totalRequests = requests.length;
    const pendingTotal = pendingReview + superadminQueue;

    const approvedPct =
      totalRequests > 0 ? Math.round((approved / totalRequests) * 100) : 0;
    const rejectedPct =
      totalRequests > 0 ? Math.round((rejected / totalRequests) * 100) : 0;
    const pendingPct =
      totalRequests > 0 ? Math.round((pendingTotal / totalRequests) * 100) : 0;

    const totalIssued = cards.length;
    const blockedCards = cards.filter((c) => Boolean(c?.blocked)).length;
    const activeCards = Math.max(0, totalIssued - blockedCards);

    const activePct =
      totalIssued > 0 ? Math.round((activeCards / totalIssued) * 100) : 0;
    const blockedPct =
      totalIssued > 0 ? Math.round((blockedCards / totalIssued) * 100) : 0;

    // Branch Volume aggregation: count issued cards per frontend branch
    const branchCounts = new Map<string, number>();
    community.branches.forEach((b) => branchCounts.set(b.value, 0));

    cards.forEach((c) => {
      const code = String(c?.profile?.branch || "").toUpperCase();
      if (branchCounts.has(code)) {
        branchCounts.set(code, (branchCounts.get(code) || 0) + 1);
      } else {
        const matched = community.branches.find(
          (b) =>
            b.value.toLowerCase() === code.toLowerCase() ||
            b.label.toLowerCase() === code.toLowerCase(),
        );
        if (matched) {
          branchCounts.set(
            matched.value,
            (branchCounts.get(matched.value) || 0) + 1,
          );
        }
      }
    });

    const branchData = community.branches.map((b) => ({
      code: b.value,
      branch: b.label,
      count: branchCounts.get(b.value) || 0,
    }));

    return {
      pendingReview,
      superadminQueue,
      approved,
      rejected,
      activeAdmins,
      totalRequests,
      pendingTotal,
      approvedPct,
      rejectedPct,
      pendingPct,
      totalIssued,
      activeCards,
      blockedCards,
      activePct,
      blockedPct,
      branchData,
    };
  }, [requests, cards, admins]);

  // Donut SVG geometry (r = 15.9155 -> circumference = 100): always 3 equal (~33%) sections
  const radius = 15.9155;
  const donutSegments = useMemo(() => {
    const raw = [
      {
        key: "approved",
        label: "Approved",
        count: stats.approved,
        color: "#059669",
      },
      {
        key: "rejected",
        label: "Rejected",
        count: stats.rejected,
        color: "#DC2626",
      },
      {
        key: "pending",
        label: "Pending",
        count: stats.pendingTotal,
        color: "#F97316",
      },
    ];

    const gap = 1.6;
    const dash = (100 - gap * raw.length) / raw.length;
    return raw.map((seg, index) => ({
      ...seg,
      dash,
      offset: index * (dash + gap),
    }));
  }, [stats]);

  const kpiCards = [
    {
      label: "PENDING REQUEST",
      count: stats.pendingReview,
      subtitle: "Request Review",
      countColor: "text-orange-500",
      icon: <Clock size={18} className="text-orange-500" />,
    },
    {
      label: "FINAL REVIEW",
      count: stats.superadminQueue,
      subtitle: "Final Approval",
      countColor: "text-black",
      icon: <FileUp size={18} className="text-black" />,
    },
    {
      label: "APPROVED CARDS",
      count: stats.approved,
      subtitle: "Active",
      countColor: "text-emerald-600",
      icon: <ShieldCheck size={18} className="text-emerald-600" />,
    },
    {
      label: "REJECTED",
      count: stats.rejected,
      subtitle: "Declined",
      countColor: "text-red-600",
      icon: <XCircle size={18} className="text-red-600" />,
    },
    {
      label: "ACTIVE ADMINS",
      count: stats.activeAdmins,
      subtitle: "System staff",
      countColor: "text-[#2563EB]",
      icon: <Users size={18} className="text-[#2563EB]" />,
    },
  ];

  // Column chart scaling: starts at max 5, increases as max + 3 (e.g., 10 -> 13)
  const areaCount = stats.branchData.length;
  const isCompactAreas = areaCount > 7;
  const barMaxWidthClass =
    areaCount > 12 ? "max-w-7" : isCompactAreas ? "max-w-10" : "max-w-16";
  const areaGapClass = isCompactAreas ? "gap-1.5 sm:gap-2" : "gap-2 sm:gap-4";
  const areaPadClass = isCompactAreas ? "px-1 sm:px-2" : "px-2 sm:px-4";
  const highestBranchCount = Math.max(
    0,
    ...stats.branchData.map((b) => b.count),
  );
  const yMax = Math.max(5, highestBranchCount + 3);

  const yTicks = useMemo(() => {
    if (yMax <= 6) {
      return Array.from({ length: yMax + 1 }, (_, i) => yMax - i);
    }
    const ticks = new Set<number>();
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      ticks.add(Math.round((yMax * (steps - i)) / steps));
    }
    return Array.from(ticks).sort((a, b) => b - a);
  }, [yMax]);

  return (
    <div className="space-y-3.5">
      {/* TOP ACTION BAR: REFRESH ALL DATA */}
      {/* {onRefresh && (
        <div className="flex justify-end">
          <IconButton
            icon={
              <RefreshCw
                size={15}
                className={isRefreshing ? "animate-spin" : ""}
              />
            }
            tooltip="Refresh dashboard data"
            tone="default"
            disabled={isRefreshing}
            onClick={onRefresh}
          />
        </div>
        
      )} */}

      {/* TOP 5 KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {kpiCards.map((item) => (
          <div
            key={item.label}
            className="rounded-lg bg-white border border-gray-300 p-4 shadow-2xs flex flex-col justify-between transition hover:border-slate-300"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-extrabold tracking-wider text-black uppercase leading-snug">
                {item.label}
              </span>
              <span className="shrink-0 bg-transparent">{item.icon}</span>
            </div>

            <div className="mt-2.5">
              <p
                className={`text-3xl font-extrabold tabular-nums leading-none ${item.countColor}`}
              >
                {item.count}
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MIDDLE ROW: REQUEST PIPELINE + CARD LIFECYCLE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* LEFT: Request Pipeline Distribution */}
        <div className="rounded-lg bg-white border border-gray-300 p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-black">
               Request Status Summary

              </h2>
            {/*   <p className="text-xs text-slate-500 mt-0.5">
                Hover over a slice to inspect status count
              </p> */}
            </div>
              <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-black tabular-nums">
              Total Requests: {stats.totalRequests}
            </span>
          </div>

          <div className="my-3 flex flex-col items-center justify-center">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {/* Track */}
                <circle
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="3.8"
                  className="pointer-events-none"
                />

                {donutSegments.map((seg) => (
                  <circle
                    key={seg.key}
                    cx="18"
                    cy="18"
                    r={radius}
                    fill="none"
                    pointerEvents="stroke"
                    stroke={seg.color}
                    strokeWidth="3.8"
                    strokeDasharray={`${seg.dash} ${100 - seg.dash}`}
                    strokeDashoffset={-seg.offset}
                    className="cursor-pointer transition-opacity hover:opacity-85"
                    onMouseEnter={(e) =>
                      setHoveredSlice({
                        label: seg.label,
                        count: seg.count,
                        color: seg.color,
                        x: e.clientX,
                        y: e.clientY,
                      })
                    }
                    onMouseMove={(e) =>
                      setHoveredSlice({
                        label: seg.label,
                        count: seg.count,
                        color: seg.color,
                        x: e.clientX,
                        y: e.clientY,
                      })
                    }
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                ))}
              </svg>

              {/* Center Total */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-slate-700 tabular-nums">
                  {stats.totalRequests}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Total
                </span>
              </div>

              {/* White Background + Black Text Tooltip below cursor on Hover */}
              {hoveredSlice && (
                <div
                  style={{
                    position: "fixed",
                    left: hoveredSlice.x,
                    top: hoveredSlice.y + 14,
                    transform: "translateX(-50%)",
                  }}
                  className="pointer-events-none z-50 flex items-center gap-2 rounded-lg bg-white border border-gray-300 px-3 py-1.5 shadow-md whitespace-nowrap"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: hoveredSlice.color }}
                  />
                  <span className="text-xs font-semibold text-black tabular-nums">
                    {hoveredSlice.label}: {hoveredSlice.count}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Horizontal Legend */}
          <div className="flex flex-wrap items-center justify-center gap-5 pt-1 text-xs font-semibold text-black">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              <span>Approved: {stats.approved}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
              <span>Rejected: {stats.rejected}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <span>Pending: {stats.pendingTotal}</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Card Lifecycle & Health */}
        <div className="rounded-lg bg-white border border-gray-300 p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-black">
              Card Lifecycle &amp; Health
            </h2>
            <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-black tabular-nums">
              Total Issued: {stats.totalIssued} 
            </span>
          </div>

          <div className="my-auto py-4 grid grid-cols-2 divide-x divide-gray-300">
            {/* Active Cards Column */}
            <div className="flex flex-col items-center justify-center px-4 text-center">
              <span className="text-xs font-extrabold tracking-wider text-black uppercase">
                ACTIVE CARDS
              </span>
              <div className="my-3.5 flex items-center justify-center">
                <ShieldCheck
                  size={44}
                  strokeWidth={2.2}
                  className="text-emerald-600"
                />
              </div>
              <p className="text-3xl font-extrabold text-black tabular-nums">
                {stats.activeCards}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">
                {stats.activePct}% of issued cards
              </p>
            </div>

            {/* Blocked Cards Column */}
            <div className="flex flex-col items-center justify-center px-4 text-center">
              <span className="text-xs font-extrabold tracking-wider text-black uppercase">
                BLOCKED CARDS
              </span>
              <div className="my-3.5 flex items-center justify-center">
                <Ban size={44} strokeWidth={2.2} className="text-red-600" />
              </div>
              <p className="text-3xl font-extrabold text-black tabular-nums">
                {stats.blockedCards}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">
                {stats.blockedPct}% of issued cards
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: AREA VOLUME COLUMN CHART */}
      <div className="rounded-lg bg-white border border-gray-300 p-4 sm:p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-base font-bold text-black">Area Volume</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Issued cards breakdown by area
            </p>
          </div>
          <span className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-black tabular-nums">
            Total Areas: {areaCount}
          </span>
        </div>

        {/* Column Chart */}
        <div className="flex gap-3 items-stretch">
          {/* Y-Axis Labels */}
          <div className="w-8 shrink-0 pt-6 flex flex-col">
            <div className="h-36 flex flex-col justify-between items-end pr-1 text-[11px] font-semibold text-slate-500 tabular-nums select-none">
              {yTicks.map((t) => (
                <span key={t} className="leading-none">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Plot Area + X-Axis Labels (always fits without horizontal scroll) */}
          <div className="flex-1 min-w-0 pt-6">
            <div className="flex flex-col w-full">
              <div className="relative h-36 border-l border-b border-gray-300">
                {/* Horizontal Gridlines */}
                {yTicks.map((t) => {
                  const topPct = ((yMax - t) / yMax) * 100;
                  return (
                    <div
                      key={t}
                      className="pointer-events-none absolute inset-x-0 border-t border-dashed border-gray-300/80"
                      style={{ top: `${topPct}%` }}
                    />
                  );
                })}

                {/* Columns */}
                <div
                  className={`relative z-10 h-full flex items-end ${areaGapClass} ${areaPadClass}`}
                >
                  {stats.branchData.map((b) => {
                    const pct = Math.min(100, (b.count / yMax) * 100);
                    const isZero = b.count === 0;
                    const isHovered = hoveredBranch === b.code;
                    return (
                      <div
                        key={b.code}
                        className="flex-1 min-w-0 h-full flex flex-col items-center justify-end relative group"
                        onMouseEnter={() => setHoveredBranch(b.code)}
                        onMouseLeave={() => setHoveredBranch(null)}
                      >
                        <span
                          className={`absolute left-1/2 -translate-x-1/2 font-extrabold text-black tabular-nums pointer-events-none ${
                            isCompactAreas ? "text-[11px]" : "text-xs"
                          }`}
                          style={{
                            bottom: isZero ? "8px" : `calc(${pct}% + 4px)`,
                          }}
                        >
                          {b.count}
                        </span>

                        {isHovered && (
                          <div
                            className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-lg bg-black text-white text-[11px] font-semibold whitespace-nowrap shadow-md"
                            style={{
                              bottom: isZero ? "28px" : `calc(${pct}% + 24px)`,
                            }}
                          >
                            {b.branch}: {b.count}{" "}
                            {b.count === 1 ? "Card" : "Cards"}
                          </div>
                        )}

                        <div
                          className={`w-full ${barMaxWidthClass} rounded-t-lg transition-all duration-300 ${
                            isZero
                              ? "bg-[#2563EB]/50"
                              : "bg-[#2563EB] group-hover:bg-[#1D4ED8]"
                          }`}
                          style={{
                            height: isZero ? "4px" : `max(6px, ${pct}%)`,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* X-Axis Area Labels */}
              <div className={`flex ${areaGapClass} ${areaPadClass} pt-2`}>
                {stats.branchData.map((b) => (
                  <div
                    key={b.code}
                    title={b.branch}
                    className={`flex-1 min-w-0 text-center font-bold text-black leading-tight break-words ${
                      isCompactAreas
                        ? "text-[10px]"
                        : "text-[11px] sm:text-xs"
                    }`}
                  >
                    {b.branch}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
