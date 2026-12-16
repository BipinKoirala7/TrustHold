import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StateCardProps {
  icon: LucideIcon;
  header?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  variant?: "default" | "destructive";
}

export default function StateCard({
  icon: Icon,
  header,
  description,
  action,
  variant = "default",
}: StateCardProps) {
  const destructive = variant === "destructive";

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-input bg-card px-6 py-14 text-center">
      <div
        className={cn(
          "flex size-11 items-center justify-center rounded-full",
          destructive ? "bg-destructive/10" : "bg-muted",
        )}
      >
        <Icon
          aria-hidden
          className={cn(
            "size-5",
            destructive ? "text-destructive" : "text-muted-foreground",
          )}
        />
      </div>
      <div className="space-y-1">
        {header && <h3 className="text-sm font-semibold">{header}</h3>}
        {description && (
          <p className="max-w-sm text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
