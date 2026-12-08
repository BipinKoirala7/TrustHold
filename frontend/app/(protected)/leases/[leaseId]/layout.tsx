import { LeaseShell } from "@/components/lease/detail/LeaseShell";

export default function LeaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LeaseShell>{children}</LeaseShell>;
}
