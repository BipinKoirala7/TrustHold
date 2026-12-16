"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-cache-key";
import { getLandlordProperties } from "@/lib/api/property";
import { PropertyDetailsDto, PropertyType } from "@/lib/schema/propertySchema";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import NoMatchingProperties from "@/components/properties/NoMatchingProperties";
import NoProperties from "@/components/properties/NoProperties";
import PropertiesError from "@/components/properties/PropertiesError";
import PropertiesSkeleton from "@/components/properties/PropertiesSkeleton";
import PropertyRows from "@/components/properties/PropertyRows";

const headClass =
  "text-xs font-semibold uppercase tracking-wide text-muted-foreground";

interface PropertiesTableProps {
  search: string;
  type: PropertyType | "ALL";
}

function PropertiesTable({ search, type }: PropertiesTableProps) {
  const { isPending, data, refetch } = useQuery<PropertyDetailsDto[]>({
    queryKey: queryKeys.properties,
    queryFn: getLandlordProperties,
  });

  if (!isPending && !data) return <PropertiesError onRetry={() => refetch()} />;
  if (data?.length === 0) return <NoProperties />;

  const renderBody = () => {
    if (!data) return <PropertiesSkeleton />;

    const query = search.trim().toLowerCase();
    const filtered = data.filter(
      (property) =>
        (type === "ALL" || property.type === type) &&
        [property.name, property.addressLine, property.city].some((field) =>
          field.toLowerCase().includes(query),
        ),
    );

    if (filtered.length === 0) return <NoMatchingProperties />;
    return <PropertyRows properties={filtered} />;
  };

  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={`${headClass} pl-6`}>Name</TableHead>
            <TableHead className={`${headClass} text-center`}>Type</TableHead>
            <TableHead className={headClass}>Location</TableHead>
            <TableHead className={`${headClass} text-center`}>
              Last Updated
            </TableHead>
            <TableHead className={`${headClass} text-center`}>Leased</TableHead>
            <TableHead className={`${headClass} text-center`}>
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{renderBody()}</TableBody>
      </Table>
    </div>
  );
}

export default PropertiesTable;
