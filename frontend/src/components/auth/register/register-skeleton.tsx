import { Skeleton } from "@/components/ui/skeleton";

export function RegisterSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading</span>

      {/* Heading and subtitle */}
      <Skeleton className="h-10 w-80 max-w-full rounded-lg" />
      <Skeleton className="mt-2 h-6 w-full max-w-sm" />

      {/* "I am a..." and role cards */}
      <Skeleton className="mt-6 h-5 w-16" />
      <div className="mt-2 grid grid-cols-2 gap-3">
        <Skeleton className="h-28 rounded-2xl p-4">
          <Skeleton level={2} className="size-5" />
          <Skeleton level={2} className="mt-3 h-5 w-20" />
          <Skeleton level={2} className="mt-2 h-4 w-32 max-w-full" />
        </Skeleton>
        <Skeleton className="h-28 rounded-2xl p-4">
          <Skeleton level={2} className="size-5" />
          <Skeleton level={2} className="mt-3 h-5 w-16" />
          <Skeleton level={2} className="mt-2 h-4 w-32 max-w-full" />
        </Skeleton>
      </div>

      {/* Google button */}
      <Skeleton className="mt-6 h-12 rounded-xl" />

      {/* Divider: line, "or", line */}
      <div className="mt-6 flex h-5 items-center gap-4">
        <Skeleton className="h-px flex-1" />
        <Skeleton className="size-4" />
        <Skeleton className="h-px flex-1" />
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {/* Username */}
        <div>
          <Skeleton className="h-5 w-20" />
          <Skeleton className="mt-2 h-12 rounded-lg" />
        </div>

        {/* First name and last name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Skeleton className="h-5 w-20" />
            <Skeleton className="mt-2 h-12 rounded-lg" />
          </div>
          <div>
            <Skeleton className="h-5 w-20" />
            <Skeleton className="mt-2 h-12 rounded-lg" />
          </div>
        </div>

        {/* Phone number */}
        <div>
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-2 h-12 rounded-lg" />
        </div>

        {/* Email address */}
        <div>
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-2 h-12 rounded-lg" />
        </div>

        {/* Password and confirm password */}
        <div className="grid grid-cols-2 gap-5">
          <div>
            <Skeleton className="h-5 w-20" />
            <Skeleton className="mt-2 flex h-12 items-center justify-end rounded-lg px-4">
              <Skeleton level={2} className="size-4 rounded-full" />
            </Skeleton>
          </div>
          <div>
            <Skeleton className="h-5 w-32 max-w-full" />
            <Skeleton className="mt-2 flex h-12 items-center justify-end rounded-lg px-4">
              <Skeleton level={2} className="size-4 rounded-full" />
            </Skeleton>
          </div>
        </div>

        {/* Create account button */}
        <Skeleton level={2} className="h-12 rounded-xl" />
      </div>

      {/* "Already have an account? Log in" */}
      <Skeleton className="mx-auto mt-5 h-5 w-64" />
    </div>
  );
}
