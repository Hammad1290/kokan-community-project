"use client";

import { OverviewCharts } from "@/components/dashboard/overview-charts";
import { useDashboard } from "@/components/dashboard/DashboardContext";

/**
 * Dashboard Overview Page (`/dashboard`).
 */
export default function OverviewPage() {
  const { data, isFetching, refresh } = useDashboard();

  return (
    <div className="flex-1 min-h-0 overflow-y-auto flex flex-col pr-0.5">
      <div className="my-auto w-full">
        <OverviewCharts
          requests={data.requests}
          cards={data.cards}
          admins={data.admins}
          onRefresh={refresh}
          isRefreshing={isFetching}
        />
      </div>
    </div>
  );
}
