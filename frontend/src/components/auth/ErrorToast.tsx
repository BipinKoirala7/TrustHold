"use client";

import { errorMessages } from "@/lib/error-messages";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { z } from "zod";

const errorKeySchema = z
  .enum([
    ...(Object.keys(errorMessages) as [
      keyof typeof errorMessages,
      ...(keyof typeof errorMessages)[],
    ]),
    "default",
  ])
  .catch("default");

export type ErrorKey = z.infer<typeof errorKeySchema>;

function showError(error: ErrorKey) {
  const key = Object.hasOwn(errorMessages, error)
    ? (error as keyof typeof errorMessages)
    : "default";
  const { title, description } = errorMessages[key];
  toast.error(title, {
    id: `error-toast-${title}`,
    description,
  });
}

export function ErrorToast({ error }: { error: string }) {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    const parsedError = errorKeySchema.parse(error);
    showError(parsedError);

    const params = new URLSearchParams(window.location.search);
    params.delete("error");
    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [error]);

  return null;
}
