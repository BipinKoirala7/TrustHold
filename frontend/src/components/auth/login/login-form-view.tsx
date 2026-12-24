import Link from "next/link";
import { returnToSchema } from "@/lib/schema/returnTo";
import { GoogleButton } from "@/components/auth/google-button";
import { LoginForm } from "@/components/auth/login/login-form";
import { OrDivider } from "@/components/auth/or-divider";
import { ROUTES } from "@/lib/routes";
import { z } from "zod";
import { ErrorToast } from "@/components/auth/ErrorToast";

const loginParams = z.object({
  error: z.string().optional().catch(undefined),
  returnTo: returnToSchema,
});

export default async function LoginFormView({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"];
}) {
  const parsedParams = loginParams.parse(await searchParams);
  const error = parsedParams.error;
  const returnTo = parsedParams.returnTo;

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Welcome back
      </h1>
      <p className="mt-2 text-muted-foreground">
        Sign in to manage your leases and deposit activity.
      </p>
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
        {error && <ErrorToast error={error} />}
      </p>
    </div>
  );
}
