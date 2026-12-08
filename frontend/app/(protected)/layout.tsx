import { AppSidebar } from "@/components/dashboard/sidebar";
import ProtectedLayout from "@/components/ProtectedLayout";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<Skeleton className="h-screen w-full" />}>
      <ProtectedLayout>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden">
              <SidebarTrigger />
            </header>
            <main className="flex-1 p-6 md:p-8 bg-muted">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </ProtectedLayout>
    </Suspense>
  );
}
