import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LeaseRow } from "./lease-row";
import { LeaseSummaryDto } from "@/lib/schema/leaseSchema";
import { LeasesTableEmpty } from "./lease-table-empty";

const headClass =
  "text-xs font-semibold tracking-wide text-muted-foreground uppercase";

export function LeasesTable({
  leases,
  search,
  status,
}: {
  leases: LeaseSummaryDto[];
  search: string;
  status: string;
}) {
  console.log(search, status);
  console.log(leases);

  let filteredLeases = leases;

  if (search) {
    filteredLeases = filteredLeases.filter((lease) => {
      const propertyName = lease.propertySummary.name.toLowerCase();
      const tenantName = lease.tenantName?.toLowerCase() ?? "";
      const searchTerm = search.toLowerCase();

      return (
        propertyName.includes(searchTerm) || tenantName.includes(searchTerm)
      );
    });
  }

  if (status !== "all") {
    filteredLeases = filteredLeases.filter((lease) => lease.status === status);
  }
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <Table>
        <TableHeader className="bg-muted/40">
          <TableRow className="hover:bg-transparent">
            <TableHead className={headClass}>Property</TableHead>
            <TableHead className={`${headClass} hidden md:table-cell`}>
              Tenant
            </TableHead>
            <TableHead className={headClass}>Deposit</TableHead>
            <TableHead className={headClass}>Status</TableHead>
            <TableHead className={`${headClass} hidden lg:table-cell`}>
              Timeline
            </TableHead>
            <TableHead className="w-10" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredLeases.length > 0 ? (
            filteredLeases.map((lease) => (
              <LeaseRow key={lease.id} lease={lease} />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={6} className="">
                <LeasesTableEmpty
                  header="No Leases Found"
                  description="Try adjusting your search or filter to find what you're looking for."
                />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
