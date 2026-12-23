"use client";

import { useState } from "react";
import { LeasesTable } from "@/components/lease/leases-view-page/lease-table";
import { LeasesTableSkeleton } from "@/components/lease/leases-view-page/lease-table-skeleton";
import { LeasesTableError } from "@/components/lease/leases-view-page/lease-table-error";
import { LeasesTableEmpty } from "@/components/lease/leases-view-page/lease-table-empty";
import { LeasesToolbar } from "@/components/lease/leases-view-page/lease-toolbar";
import { getLeases } from "@/lib/api/lease";
import { LeaseSummaryDto } from "@/lib/schema/leaseSchema";
import { useQuery } from "@tanstack/react-query";

export function LeasesView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const { isPending, isError, data, refetch, isFetching } = useQuery<
    LeaseSummaryDto[]
  >({
    queryKey: ["leases"],
    queryFn: getLeases,
  });

  return (
    <div className="flex flex-col gap-4">
      <LeasesToolbar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />
      {isPending ? (
        <LeasesTableSkeleton />
      ) : isError ? (
        <LeasesTableError onRetry={() => refetch()} isRetrying={isFetching} />
      ) : data.length === 0 ? (
        <LeasesTableEmpty
          header="No Leases Yet"
          description="Leases you create for your properties will show up here, along with their deposit and move-out status."
        />
      ) : (
        <LeasesTable leases={data} search={search} status={status} />
      )}
    </div>
  );
}
