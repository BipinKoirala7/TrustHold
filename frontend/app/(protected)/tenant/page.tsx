import { GreetingHeader } from "@/components/dashboard/greeting-header";
import { requireSession } from "@/lib/api/session";

export default async function TenantDashboardPage() {
  const user = await requireSession();
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <GreetingHeader
        firstName={`${user.firstName} ${user.lastName}`}
        subtitle="Your deposits, evidence, and next steps are all in one place."
      />
      {/* 
      <StatsGrid stats={tenantStats} />
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <PendingActionsCard actions={tenantPendingActions} />
        <RecentActivityCard entries={tenantActivity} />
      </div> */}
      Tenant yet to be implemented. Please check back later for updates on your
      dashboard and activities.
    </div>
  );
}
