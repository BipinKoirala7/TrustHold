"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useGetLeaseDetail } from "@/hooks/useGetLeaseDetail";
import { handleError } from "@/lib/api/api-error";
import { LeaseHeader } from "./LeaseHeader";
import { LeaseStepper } from "./LeaseStepper";
import { LeaseTabs } from "./LeaseTabs";

export function LeaseShell({ children }: { children: React.ReactNode }) {
  const { leaseId } = useParams<{ leaseId: string }>();
  const {
    data: lease,
    error,
    isError,
    isPending,
    isFetching,
    refetch,
  } = useGetLeaseDetail(leaseId);

  useEffect(() => {
    if (error)
      handleError(error, "Failed to fetch lease details. Please try again.");
  }, [error]);

  if (isPending) {
    return (
      <div className="flex flex-col gap-6 p-4">
        <Skeleton className="h-24 w-full bg-muted" />
        <Skeleton className="h-28 w-full bg-muted" />
        <Skeleton className="h-64 w-full bg-muted" />
      </div>
    );
  }

  if (isError || !lease) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center">
        <h2 className="text-lg font-semibold">
          {isError ? "We couldn't load this lease" : "Lease not found"}
        </h2>
        <p className="max-w-md text-muted-foreground">
          {isError
            ? "Something went wrong while fetching the lease details. Check your connection and try again."
            : "This lease may have been removed, or you may not have access to it."}
        </p>
        <Button onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Retrying..." : "Try again"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      <LeaseHeader lease={lease} />
      <LeaseStepper status={lease.status} />
      <LeaseTabs leaseId={leaseId} />
      {children}
    </div>
  );
}
