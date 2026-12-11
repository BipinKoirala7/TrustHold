import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TableCell, TableRow } from "@/components/ui/table";
import { LeaseStatusBadge } from "./lease-status-badge";
import { LeaseSummaryDto } from "@/lib/schema/leaseSchema";
import { formatMoney, formatDate } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";
import { Badge } from "@/components/ui/badge";

function getTimeline(startDate: string, endDate: string | null) {
  if (!endDate) {
    return formatDate(startDate) + " - " + "Present";
  }
  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

export function LeaseRow({ lease }: { lease: LeaseSummaryDto }) {
  const href = ROUTES.leases.details(lease.id);

  return (
    <TableRow className="cursor-pointer relative">
      <TableCell className="py-3">
        <Link
          href={href}
          className="font-semibold hover:underline after:absolute after:inset-0"
        >
          {lease.propertySummary.name}
        </Link>
        <p className="text-xs text-muted-foreground">
          {lease.propertySummary.city}
        </p>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        {lease.tenantName ?? <Badge variant="secondary">Awaiting Tenant</Badge>}
      </TableCell>
      <TableCell className="font-semibold">
        {formatMoney(lease.depositAmount)}
      </TableCell>
      <TableCell>
        <LeaseStatusBadge status={lease.status} />
      </TableCell>
      <TableCell className="hidden text-muted-foreground lg:table-cell">
        {getTimeline(lease.startDate, lease.endDate)}
      </TableCell>
      <TableCell className="w-10 text-right">
        <ChevronRight className="ml-auto size-4 text-muted-foreground" />
      </TableCell>
    </TableRow>
  );
}
