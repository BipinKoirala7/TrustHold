import { ROUTES } from "@/lib/routes";
import { RegisterForm } from "./register-form";
import Link from "next/link";
import { z } from "zod";
import { ErrorToast } from "@/components/auth/ErrorToast";

const registerParams = z.object({
  error: z.string().optional().catch(undefined),
});

export default async function RegisterFormView({
  searchParams,
}: {
  searchParams: PageProps<"/register">["searchParams"];
}) {
  const parsedParams = registerParams.parse(await searchParams);
  const error = parsedParams.error;
  return (
    <div className="flex flex-col gap-4">
      {error && <ErrorToast error={error} />}

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-3xl">
          Create your account
        </h1>
        <p className="text-muted-foreground">
          Start with a private, secure lease record.
        </p>
      </div>

      <RegisterForm />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={ROUTES.login}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
