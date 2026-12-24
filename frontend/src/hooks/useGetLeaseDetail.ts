import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/api-error";
import { getLeaseDetail } from "@/lib/api/lease";
import { LeaseDetailDto } from "@/lib/schema/leaseSchema";
import { queryKeys } from "@/lib/query-cache-key";

export function useGetLeaseDetail(leaseId: string) {
  return useQuery<LeaseDetailDto, ApiError>({
    queryKey: queryKeys.lease(leaseId),
    queryFn: () => getLeaseDetail(leaseId),
  });
}
