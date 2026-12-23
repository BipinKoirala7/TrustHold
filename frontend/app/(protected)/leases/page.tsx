import { LeasesView } from "@/components/lease/leases-view-page/lease-view";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { getSession } from "@/lib/api/session";

async function LeasePage() {
  const user = await getSession();

  if (!user) {
    redirect(ROUTES.login);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Leases</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View your invitations, deposits, and lease progress.
          </p>
        </div>
        {user.role === "LANDLORD" && (
          <Link
            href={ROUTES.leases.new}
            className={buttonVariants({ size: "sm" })}
          >
            <Plus className="mr-2 h-4 w-4" />
            New Lease
          </Link>
        )}
      </div>
      <LeasesView />
    </div>
  );
}

export default LeasePage;
