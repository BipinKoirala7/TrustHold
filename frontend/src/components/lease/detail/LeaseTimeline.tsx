"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetLeaseActivity } from "@/hooks/useGetLeaseActivity";
import { handleError } from "@/lib/api/api-error";

const cardClass = "rounded-xl border bg-card p-6";

export default function LeaseTimeline() {
  const { leaseId } = useParams<{ leaseId: string }>();
  const {
    data: activities,
    error,
    isError,
    isPending,
    isFetching,
    refetch,
  } = useGetLeaseActivity(leaseId);

  useEffect(() => {
    if (error)
      handleError(error, "Failed to fetch lease activity. Please try again.");
  }, [error]);

  if (isPending) {
    return (
      <div className={cardClass}>
        <h2 className="mb-6 text-lg font-semibold">Lease activity</h2>
        <div className="space-y-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="size-10 shrink-0 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-64" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={cardClass}>
        <h2 className="mb-6 text-lg font-semibold">Lease activity</h2>
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <h3 className="text-lg font-semibold">
            We couldn&apos;t load the activity
          </h3>
          <p className="max-w-md text-muted-foreground">
            Something went wrong while fetching the lease activity. Check your
            connection and try again.
          </p>
          <Button onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? "Retrying..." : "Try again"}
          </Button>
        </div>
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className={cardClass}>
        <h2 className="mb-6 text-lg font-semibold">Lease activity</h2>
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <h3 className="text-lg font-semibold">No activity yet</h3>
          <p className="max-w-md text-muted-foreground">
            Events like lease creation, photo uploads and settlement will show
            up here as they happen.
          </p>
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={cardClass}>
      <h2 className="mb-6 text-lg font-semibold">Lease activity</h2>
      <ol className="flex flex-col gap-6">
        {activities.map((item, index) => (
          <li
            key={`${item.createdAt}-${item.activity}`}
            className="relative flex gap-4"
          >
            {index !== activities.length - 1 && (
              <span className="absolute -bottom-4 left-5 top-12 w-px bg-border" />
            )}
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="size-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold">{item.activity}</h3>
              <p className="text-muted-foreground">
                {item.actorName} {item.description}
              </p>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="size-3.5" />
                {new Date(item.createdAt).toLocaleString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
