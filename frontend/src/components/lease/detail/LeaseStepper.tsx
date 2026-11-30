import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatEnum } from "@/lib/utils";
import { cn } from "@/lib/utils";

const STEPS = [
  "PENDING_MOVE_IN",
  "ACTIVE",
  "MOVE_OUT_IN_PROGRESS",
  "MOVED_OUT",
  "AGREED",
  "SETTLED",
];

export function LeaseStepper({ status }: { status: string }) {
  const current = STEPS.indexOf(status);

  return (
    <Card>
      <CardContent className="overflow-x-auto">
        <ol className="flex min-w-xl">
          {STEPS.map((step, index) => {
            const done = index < current || status === "SETTLED";
            const active = index === current;

            return (
              <li
                key={step}
                aria-current={active ? "step" : undefined}
                className="relative flex flex-1 flex-col items-center gap-2 text-center"
              >
                {index > 0 && (
                  <span
                    className={cn(
                      "absolute top-4 right-1/2 h-px w-full",
                      index <= current ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 flex size-8 items-center justify-center rounded-full border bg-card text-sm",
                    active && "border-primary text-primary",
                    done && "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {done ? <Check className="size-4" /> : index + 1}
                </span>
                <span
                  className={cn("text-xs", !active && "text-muted-foreground")}
                >
                  {formatEnum(step)}
                </span>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
