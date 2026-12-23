import BrandSpinner from "@/components/brand/BrandSpinner";
import { AppSidebar } from "@/components/dashboard/sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { requireSession } from "@/lib/api/session";
import { Suspense } from "react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireSession();
  return (
    <Suspense fallback={<BrandSpinner />}>
      <SidebarProvider>
        <AppSidebar
          user={{
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
          }}
        />
        <SidebarInset>
          <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden">
            <SidebarTrigger />
          </header>
          <main className="w-full h-full flex-1 p-6 md:p-8 bg-muted">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </Suspense>
  );
}
