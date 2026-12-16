"use client";

import { useEffect, useRef } from "react";
import BrandSpinner from "@/components/brand/BrandSpinner";
import { ROUTES } from "@/lib/routes";
import { refreshToken } from "@/lib/api/auth";

function safeReturnTo() {
  const raw =
    new URLSearchParams(window.location.search).get("returnTo") ?? "/";
  const url = new URL(raw, window.location.origin);
  return url.origin === window.location.origin ? url.href : "/";
}

export default function SessionRefreshPage() {
  const started = useRef(false);

  useEffect(() => {
    // Prevent double execution in Strict Mode
    if (started.current) return;
    started.current = true;

    const returnTo = safeReturnTo();

    refreshToken()
      .then(() => window.location.replace(returnTo))
      .catch(() => window.location.replace(ROUTES.login));
  }, []);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <BrandSpinner />
    </div>
  );
}
