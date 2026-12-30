"use client";

import { LucideAlertTriangle, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorBoxProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
};

export default function ErrorBox({
  title = "Something went wrong",
  description = "We couldn't load this. Please try again.",
  onRetry,
  className,
}: ErrorBoxProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-6 text-center shadow-sm",
        className,
      )}
    >
      <div className="rounded-xl bg-destructive/10 p-3 text-destructive">
        <LucideAlertTriangle className="size-6" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          <RotateCw />
          Try again
        </Button>
      )}
    </div>
  );
}
