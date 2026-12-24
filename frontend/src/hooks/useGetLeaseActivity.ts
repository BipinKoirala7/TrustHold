import { ApiError } from "@/lib/api/api-error";
import { getLeaseActivity } from "@/lib/api/lease";
import { queryKeys } from "@/lib/query-cache-key";
import { LeaseActivityDto } from "@/lib/schema/leaseActivity";
import { useQuery } from "@tanstack/react-query";

export function useGetLeaseActivity(leaseId: string) {
  return useQuery<LeaseActivityDto[], ApiError>({
    queryKey: [queryKeys.leases, leaseId, "activity"],
    queryFn: () => getLeaseActivity(leaseId),
  });
}
