import { cn } from "cn";

const LEVELS = {
  1: "bg-foreground/10",
  2: "bg-foreground/15",
  3: "bg-foreground/20",
};

type SkeletonProps = React.ComponentProps<"div"> & {
  level?: keyof typeof LEVELS;
};

function Skeleton({ className, level = 1, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-md **:data-[slot=skeleton]:animate-none",
        LEVELS[level],
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
