import type { Metadata } from "next";
import { AuthShowcase } from "@/components/auth/auth-showcase";
import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import RegisterFormView from "@/components/auth/register/register-form-view";
import { Suspense } from "react";
import { RegisterSkeleton } from "@/components/auth/register/register-skeleton";

export const metadata: Metadata = {
  title: "Create account — TrustHold",
  description: "Start with a private, secure lease record.",
};

export default function RegisterPage({
  searchParams,
}: {
  searchParams: PageProps<"/register">["searchParams"];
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
      footer="By continuing, you agree to TrustHold’s Terms and Privacy Policy."
    >
      <Suspense fallback={<RegisterSkeleton />}>
        <RegisterFormView searchParams={searchParams} />
      </Suspense>
    </AuthSplitLayout>
  );
}
