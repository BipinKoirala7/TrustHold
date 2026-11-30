"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetLeaseDetail } from "@/hooks/useGetLeaseDetail";
import { handleError } from "@/lib/api/error";
import { LeaseHeader } from "./LeaseHeader";
import { LeaseStepper } from "./LeaseStepper";
import { LeaseTabs } from "./LeaseTabs";

export function LeaseShell({ children }: { children: React.ReactNode }) {
  const { leaseId } = useParams<{ leaseId: string }>();
  const { data: lease, error, isPending } = useGetLeaseDetail(leaseId);

  useEffect(() => {
    if (error)
      handleError(error, "Failed to fetch lease details. Please try again.");
  }, [error]);

  if (isPending) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!lease) {
    return (
      <p className="p-6 text-muted-foreground">
        Couldn&apos;t load this lease.
      </p>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <LeaseHeader lease={lease} />
      <LeaseStepper status={lease.status} />
      <LeaseTabs leaseId={leaseId} />
      {children}
    </div>
  );
}
