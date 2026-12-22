import { AuthShowcase } from "@/components/auth/auth-showcase";
import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { LoginSkeleton } from "@/components/auth/login/login-skeleton";
import LoginFormView from "@/components/auth/login/login-form-view";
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
    <AuthSplitLayout
      panel={
        <AuthShowcase
          className="hidden lg:flex"
          quote="A clear record, secure funds, and agreement from both sides — exactly how deposits should work."
          caption="Built for calmer rental relationships"
        />
      }
      footer="By continuing, you agree to TrustHold's Terms and Privacy Policy."
    >
      <Suspense fallback={<LoginSkeleton />}>
        <LoginFormView searchParams={searchParams} />
      </Suspense>
    </AuthSplitLayout>
  );
}
