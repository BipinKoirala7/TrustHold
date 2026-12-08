"use client";

import { useAuth } from "@/hooks/useAuth";
import { redirect, usePathname } from "next/navigation";
import { Spinner } from "./ui/spinner";
import { Role } from "@/lib/schema/userSchema";
import { homePathFor } from "@/lib/api/auth";
import { ROUTES } from "@/lib/routes";

const ROLE_PREFIXES: Record<string, Role> = {
  [ROUTES.tenant.root]: "TENANT",
  [ROUTES.landlord.root]: "LANDLORD",
};

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const path = usePathname();

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    redirect(ROUTES.login);
  }

  const requiredRole = Object.entries(ROLE_PREFIXES).find(
    ([prefix]) => path === prefix || path.startsWith(`${prefix}/`),
  )?.[1];

  if (requiredRole && user.role !== requiredRole) {
    redirect(homePathFor(user.role));
  }

  return <>{children}</>;
}
