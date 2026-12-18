import { LeaseShell } from "@/components/lease/detail/LeaseShell";

export default async function LeaseLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ leaseId: string }>;
}) {
  const { leaseId: id } = await params;
  return <LeaseShell>{children}</LeaseShell>;
}
