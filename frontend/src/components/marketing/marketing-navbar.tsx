import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav aria-label="Account" className="flex items-center gap-2">
          <Link
            href={ROUTES.login}
            className={cn(buttonVariants({ variant: "ghost" }), "px-4")}
          >
            Log in
          </Link>
          <Link href={ROUTES.register} className={cn(buttonVariants(), "px-4")}>
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}
