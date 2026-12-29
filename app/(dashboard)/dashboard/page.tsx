"use client";

import { OverviewCharts } from "@/components/dashboard/overview-charts";
import { useDashboard } from "@/components/dashboard/DashboardContext";

/**
 * Dashboard Overview Page (`/dashboard`).
 */
export default function OverviewPage() {
  const { data, isFetching, refresh } = useDashboard();

  return (
    <div className="w-full">
      <OverviewCharts
        requests={data.requests}
        cards={data.cards}
        admins={data.admins}
        onRefresh={refresh}
        isRefreshing={isFetching}
      />
    </div>
  );
}
