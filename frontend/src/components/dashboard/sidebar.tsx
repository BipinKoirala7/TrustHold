"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronUp,
  FileText,
  Home,
  Houses,
  LogOut,
  PanelLeftOpen,
  ShieldCheck,
  User,
  UserRound,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Logo } from "../brand/logo";
import { Spinner } from "../ui/spinner";
import { useEffect } from "react";
import { useLogout } from "@/hooks/useLogout";
import { ROUTES } from "@/lib/routes";

const activeStyles =
  "data-active:bg-primary data-active:text-primary-foreground data-active:hover:bg-primary/90 data-active:hover:text-primary-foreground " +
  "data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:hover:bg-primary/90 data-[active=true]:hover:text-primary-foreground";

function InsetSeparator() {
  return (
    <div className="px-2">
      <SidebarSeparator className="mx-0 w-full" />
    </div>
  );
}

export function AppSidebar() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const { state, isMobile, toggleSidebar } = useSidebar();
  const { mutate, isPending } = useLogout();

  if (!user) {
    router.replace(ROUTES.login);
    return;
  }
  const basePath =
    user.role === "LANDLORD"
      ? ROUTES.landlord.root
      : user.role === "TENANT"
        ? ROUTES.tenant.root
        : `/${user.role.toLowerCase()}`;
  const nav = [
    { label: "Dashboard", href: basePath, icon: Home },
    { label: "Leases", href: ROUTES.leases.root, icon: FileText },
    { label: "Profile", href: ROUTES.profile, icon: User },
  ];

  // On mobile the sidebar is a sheet, so it should always show the full header
  const collapsed = state === "collapsed" && !isMobile;

  // The dashboard link only matches exactly, the rest match their sub-pages too
  const isActive = (href: string) =>
    href === basePath ? pathname === href : pathname.startsWith(href);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace(ROUTES.login);
    }
  }, [isLoading, user, router]);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center">
        {collapsed ? (
          <Button
            type="button"
            onClick={toggleSidebar}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="group/logo relative flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ShieldCheck className="size-4 transition-opacity group-hover/logo:opacity-0" />
            <PanelLeftOpen className="absolute size-4 opacity-0 transition-opacity group-hover/logo:opacity-100" />
          </Button>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <Logo />
            <SidebarTrigger aria-label="Collapse sidebar" />
          </div>
        )}
      </SidebarHeader>

      <InsetSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    tooltip={item.label}
                    isActive={isActive(item.href)}
                    className={activeStyles}
                    render={<Link href={item.href} />}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {user.role === "LANDLORD" && (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    tooltip="Admin"
                    isActive={isActive("/landlord/properties")}
                    className={activeStyles}
                    render={<Link href="/landlord/properties" />}
                  >
                    <Houses />
                    <span>Properties</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <InsetSeparator />

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                className="cursor-pointer"
                render={<SidebarMenuButton size="lg" />}
              >
                <div className="flex aspect-square size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {user.firstName[0] + user.lastName[0]}
                </div>
                <div className="grid flex-1 text-left leading-tight">
                  <span className="truncate text-sm font-semibold">
                    {user.firstName + " " + user.lastName}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {user.role}
                  </span>
                </div>
                <ChevronUp className="size-4 text-muted-foreground group-data-[collapsible=icon]:hidden" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side={isMobile ? "top" : "right"}
                align="end"
                sideOffset={8}
                className="min-w-44"
              >
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-primary/10"
                  onClick={() => mutate()}
                  disabled={isPending}
                >
                  <LogOut />
                  {isPending ? <Spinner /> : "Log out"}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-primary/10"
                  render={<Link href={ROUTES.profile} />}
                >
                  <UserRound />
                  Profile
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
