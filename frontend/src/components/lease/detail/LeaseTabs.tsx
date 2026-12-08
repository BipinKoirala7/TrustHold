"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";

const TABS = [
  { label: "Overview", getHref: ROUTES.leases.details },
  { label: "Photos", getHref: ROUTES.leases.photos },
  { label: "Settlement", getHref: ROUTES.leases.settlement },
  { label: "Timeline", getHref: ROUTES.leases.timeline },
];

export function LeaseTabs({ leaseId }: { leaseId: string }) {
  const pathname = usePathname();

  return (
    <nav className="flex gap-6 overflow-x-auto border-b">
      {TABS.map((tab) => {
        const href = tab.getHref(leaseId);

        return (
          <Link
            key={tab.label}
            href={href}
            className={cn(
              "border-b-2 px-1 pb-3 text-sm font-medium",
              pathname === href
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
