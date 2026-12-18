"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold">Server unreachable</h2>
      <p className="text-muted-foreground">
        We couldn't connect to the server. Please try again.
      </p>
      <Button
        onClick={() => retry()}
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        Try again
      </Button>
    </div>
  );
}

export default Error;
