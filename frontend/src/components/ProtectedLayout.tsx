import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { getSession } from "@/lib/api/session";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSession();

  if (!user) {
    redirect(ROUTES.login);
  }

  return <>{children}</>;
}
