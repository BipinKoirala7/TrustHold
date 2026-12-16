import { SearchX } from "lucide-react";
import { TableCell, TableRow } from "@/components/ui/table";

export default function NoMatchingProperties() {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={6} className="py-16">
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted">
            <SearchX className="size-6 text-muted-foreground" />
          </div>
          <p className="font-medium">No matching properties</p>
          <p className="text-sm text-muted-foreground">
            Try a different search or property type.
          </p>
        </div>
      </TableCell>
    </TableRow>
  );
}
