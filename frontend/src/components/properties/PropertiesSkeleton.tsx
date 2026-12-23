import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

export default function PropertiesSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i}>
          <TableCell className="pl-6">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="mt-2 h-3 w-56" />
          </TableCell>
          <TableCell>
            <Skeleton className="mx-auto h-5 w-20 rounded-full" />
          </TableCell>
          <TableCell>
            <Skeleton className="h-4 w-44" />
          </TableCell>
          <TableCell>
            <Skeleton className="mx-auto h-4 w-24" />
          </TableCell>
          <TableCell>
            <Skeleton className="mx-auto size-5 rounded-full" />
          </TableCell>
          <TableCell>
            <Skeleton className="mx-auto size-8 rounded-md" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}
