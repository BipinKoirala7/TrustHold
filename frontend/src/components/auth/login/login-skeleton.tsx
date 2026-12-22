import { Skeleton } from "@/components/ui/skeleton";

export function LoginSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading</span>

      {/* Heading and subtitle */}
      <Skeleton className="h-10 w-64 rounded-lg" />
      <Skeleton className="mt-2 h-6 w-full max-w-sm" />

      <div className="mt-8 flex flex-col gap-6">
        {/* Google button */}
        <Skeleton className="h-12 rounded-xl" />

        {/* Divider: line, "or", line */}
        <div className="flex h-5 items-center gap-4">
          <Skeleton className="h-px flex-1" />
          <Skeleton className="size-4" />
          <Skeleton className="h-px flex-1" />
        </div>

        <div className="flex flex-col gap-5">
          {/* Email label and input */}
          <div>
            <Skeleton className="h-5 w-28" />
            <Skeleton className="mt-2 h-12 rounded-xl" />
          </div>

          {/* Password label, forgot password link, input and eye icon */}
          <div>
            <div className="flex justify-between">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-32" />
            </div>
            <Skeleton className="mt-2 flex h-12 items-center justify-end rounded-xl px-4">
              <Skeleton level={2} className="size-4 rounded-full" />
            </Skeleton>
          </div>

          {/* Sign in button */}
          <Skeleton level={2} className="h-12 rounded-xl" />
        </div>
      </div>

      {/* "New to TrustHold? Create an account" */}
      <Skeleton className="mx-auto mt-8 h-5 w-64" />
    </div>
  );
}
