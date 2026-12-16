import { LandlordRecentActivity } from "@/components/dashboard/recent-activity/landlord-recent-activity";
import { LandlordStatsGrid } from "@/components/dashboard/stats/landlord-stats-grid";
import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { ROUTES } from "@/lib/routes";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/api/session";

async function LandlordDashboardPage() {
  const user = await getSession();

  if (!user) {
    redirect(ROUTES.login);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <GreetingHeader
        firstName={`${user.firstName} ${user.lastName}`}
        subtitle="Here's what's happening across your leases today."
      />
      <LandlordStatsGrid />
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* <PendingActionsCard actions={pendingActions} /> */}
        <LandlordRecentActivity />
      </div>
    </div>
  );
}

export default LandlordDashboardPage;
