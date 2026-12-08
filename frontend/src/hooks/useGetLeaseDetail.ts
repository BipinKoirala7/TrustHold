import { useQuery } from "@tanstack/react-query";
import { ApiError, handleError } from "@/lib/api/error";
import { getLeaseDetail } from "@/lib/api/lease";
import { LeaseDetailDto } from "@/lib/schema/leaseSchema";
import { queryKeys } from "@/lib/query-cache-key";

export function useGetLeaseDetail(leaseId: string) {
  return useQuery<LeaseDetailDto, ApiError>({
    queryKey: [queryKeys.leases, leaseId],
    queryFn: () => getLeaseDetail(leaseId),
  });
}
