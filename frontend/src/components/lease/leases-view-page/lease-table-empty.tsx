import { FileText } from "lucide-react";
import type { ReactNode } from "react";

export function LeasesTableEmpty({
  action,
  header,
  description,
}: {
  action?: ReactNode;
  header: string;
  description: string;
}) {
  return (
    <div className="bg-card border border-input flex flex-col items-center justify-center gap-3 rounded-xl px-6 py-14 text-center">
      <div className="flex size-11 items-center justify-center rounded-full bg-muted">
        <FileText className="size-5 text-muted-foreground" />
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
