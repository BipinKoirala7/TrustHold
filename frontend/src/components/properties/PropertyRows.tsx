import { CircleCheck, CircleMinus } from "lucide-react";
import { PropertyDetailsDto } from "@/lib/schema/propertySchema";
import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import DeletePropertyButton from "@/components/properties/delete-property-button";

function PropertyRow({ property }: { property: PropertyDetailsDto }) {
  const leasedLabel = property.isPropertyLeased ? "Leased" : "Not leased";

  return (
    <TableRow>
      <TableCell className="pl-6">
        <div className="font-medium">{property.name}</div>
        <div className="max-w-xs truncate text-sm text-muted-foreground">
          {property.description}
        </div>
      </TableCell>
      <TableCell className="text-center">
        <Badge variant="secondary">
          {property.type.charAt(0) + property.type.slice(1).toLowerCase()}
        </Badge>
      </TableCell>
      <TableCell className="text-muted-foreground">
        {property.addressLine}, {property.city}
      </TableCell>
      <TableCell className="text-center text-muted-foreground">
        {new Date(property.updatedAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </TableCell>
      <TableCell className="text-muted-foreground">
        <div className="flex justify-center" title={leasedLabel}>
          {property.isPropertyLeased ? (
            <CircleCheck aria-hidden className="size-5 text-primary" />
          ) : (
            <CircleMinus aria-hidden className="size-5 text-muted-foreground" />
          )}
          <span className="sr-only">{leasedLabel}</span>
        </div>
      </TableCell>
      <TableCell className="text-center">
        {property.isArchived ? (
          <span className="text-sm text-muted-foreground">Archived</span>
        ) : (
          <DeletePropertyButton id={property.id} name={property.name} />
        )}
      </TableCell>
    </TableRow>
  );
}

export default function PropertyRows({
  properties,
}: {
  properties: PropertyDetailsDto[];
}) {
  return (
    <>
      {properties.map((property) => (
        <PropertyRow key={property.id} property={property} />
      ))}
    </>
  );
}
