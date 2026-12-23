"use client";

import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetLeaseDetail } from "@/hooks/useGetLeaseDetail";
import { formatDate, formatEnum, formatMoney } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { NextActionCard } from "./NextActionCard";
import { User } from "lucide-react";

export function LeaseOverview() {
  const { leaseId } = useParams<{ leaseId: string }>();
  // Same query key as the layout, so the cached data is shared
  const { data: lease } = useGetLeaseDetail(leaseId);

  if (!lease) return null;

  const { landlord, tenant } = lease;
  const people = tenant ? [landlord, tenant] : [landlord];

  const terms = [
    { label: "Landlord", value: `${landlord.firstName} ${landlord.lastName}` },
    {
      label: "Tenant",
      value: tenant
        ? `${tenant.firstName} ${tenant.lastName}`
        : "Invitation pending",
    },
    { label: "Monthly rent", value: formatMoney(lease.monthlyRent) },
    { label: "Lease start", value: formatDate(lease.startDate) },
    {
      label: "Lease end",
      value: lease.endDate ? formatDate(lease.endDate) : "-",
    },
    {
      label: "Move-in date",
      value: lease.movedInAt ? formatDate(lease.movedInAt) : "Not moved in yet",
    },
  ];

  return (
    <div
      className={cn(
        "grid gap-6",
        lease.nextAction && "lg:grid-cols-[1fr_20rem]",
      )}
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Lease terms</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-3">
              {terms.map((term) => (
                <div key={term.label}>
                  <dt className="text-sm text-muted-foreground">
                    {term.label}
                  </dt>
                  <dd className="font-medium">{term.value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>People</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {people.map((person) => (
              <div
                key={person.id}
                className="flex items-center gap-4 rounded-lg border p-4"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <User className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-medium">
                    {person.firstName} {person.lastName}
                  </p>
                  <p className="break-all text-sm text-muted-foreground">
                    {formatEnum(person.role)} · {person.email}
                  </p>
                </div>
              </div>
            ))}
            {!tenant && (
              <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                Waiting for the tenant to join
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {lease.nextAction && <NextActionCard action={lease.nextAction} />}
    </div>
  );
}
