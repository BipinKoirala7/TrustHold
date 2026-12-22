import LoginPageView from "@/components/auth/login/LoginPage";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Log in — TrustHold",
  description: "Sign in to manage your leases and deposit activity.",
};

export default function LoginPage({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"];
}) {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center">
          Loading...
        </div>
      }
    >
      <LoginPageView searchParams={searchParams} />
    </Suspense>
  );
}
