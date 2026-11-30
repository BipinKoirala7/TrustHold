import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatEnum, formatMoney } from "@/lib/utils";
import { LeaseDetailDto } from "@/lib/schema/leaseSchema";

export function LeaseHeader({ lease }: { lease: LeaseDetailDto }) {
  const { property } = lease;

  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-2">
        <Badge
          variant="outline"
          className="border-highlight/40 bg-highlight/10"
        >
          {formatEnum(lease.status)}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">{property.name}</h1>
        <p className="text-muted-foreground">
          {property.city} · {formatEnum(property.type)} · {property.addressLine}
        </p>
      </div>

      <Card>
        <CardContent className="flex gap-6">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Security deposit</p>
            <p className="text-lg font-semibold">
              {formatMoney(lease.depositAmount)}
            </p>
          </div>
          <div className="space-y-1 border-l pl-6">
            <p className="text-sm text-muted-foreground">Deposit status</p>
            <Badge variant="secondary">{formatEnum(lease.depositStatus)}</Badge>
          </div>
        </CardContent>
      </Card>
    </header>
  );
}
