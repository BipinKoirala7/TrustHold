import LoginPageView from "@/components/auth/login/LoginPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in — TrustHold",
  description: "Sign in to manage your leases and deposit activity.",
};

export default function LoginPage() {
  return <LoginPageView />;
}
