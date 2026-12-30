import { LandlordRecentActivity } from "@/components/dashboard/recent-activity/landlord-recent-activity";
import { LandlordStatsGrid } from "@/components/dashboard/stats/landlord-stats-grid";
import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { requireSession } from "@/lib/api/session";
import { Suspense } from "react";
import { LandlordStatsSkeleton } from "@/components/dashboard/stats/landlord-stats-skeleton";
import CustomErrorBoundary from "@/components/shared/CustomErrorBoundary";

async function LandlordDashboardPage() {
  const user = await requireSession();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <GreetingHeader
        firstName={`${user.firstName} ${user.lastName}`}
        subtitle="Here's what's happening across your leases today."
      />
      <CustomErrorBoundary title="Could not load your dashboard stats. Please try again.">
        <Suspense fallback={<LandlordStatsSkeleton />}>
          <LandlordStatsGrid />
        </Suspense>
      </CustomErrorBoundary>
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* <PendingActionsCard actions={pendingActions} /> */}
        <LandlordRecentActivity />
      </div>
    </div>
  );
}

export default LandlordDashboardPage;
