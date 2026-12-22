import Link from "next/link";
import { AuthShowcase } from "@/components/auth/auth-showcase";
import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { GoogleButton } from "@/components/auth/google-button";
import { LoginForm } from "@/components/auth/login/login-form";
import { OrDivider } from "@/components/auth/or-divider";
import { ROUTES } from "@/lib/routes";
import { z } from "zod";
import { CircleAlert } from "lucide-react";

const loginParams = z.object({
  error: z.string().optional().catch(undefined),
  returnTo: z.string().optional().catch(undefined),
});

const OAUTH_ERRORS: Record<string, string> = {
  wrong_provider:
    "This email is already registered. Please log in with your email and password.",
  role: "Please choose a role on the sign-up page before continuing with Google.",
};

const DEFAULT_OAUTH_ERROR = "Please try again or use email and password.";

export default async function LoginPageView({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"];
}) {
  const parsedParams = loginParams.parse(await searchParams);
  const error = parsedParams.error;
  const returnTo = parsedParams.returnTo;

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
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Welcome back
      </h1>
      <p className="mt-2 text-muted-foreground">
        Sign in to manage your leases and deposit activity.
      </p>

      {error && (
        <div
          role="alert"
          className="mt-6 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm"
        >
          <CircleAlert
            className="size-5 shrink-0 text-destructive"
            aria-hidden
          />
          <div>
            <p className="font-semibold text-destructive/75">
              Google sign-in failed
            </p>
            <p className="mt-1 text-muted-foreground">
              {OAUTH_ERRORS[error] ?? DEFAULT_OAUTH_ERROR}
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-6">
        <GoogleButton />
        <OrDivider />
        <LoginForm returnTo={returnTo} />
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        New to TrustHold?{" "}
        <Link
          href={ROUTES.register}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthSplitLayout>
  );
}
