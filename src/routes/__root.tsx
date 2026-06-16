import { useEffect } from "react";
import { Outlet, createRootRoute, Link, useLocation } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";
import { Cursor } from "@/components/effects/cursor";
import { Grain } from "@/components/effects/grain";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { PageTransition } from "@/components/effects/page-transition";
import { profile } from "@/data/profile";

export const Route = createRootRoute({
  component: RootLayout,
});

function NavLink({
  to,
  children,
  exact,
}: {
  to: string;
  children: React.ReactNode;
  exact?: boolean;
}) {
  return (
    <Link
      to={to}
      activeOptions={exact ? { exact: true } : undefined}
      className="nav-link font-mono-tag text-[11px] uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-foreground"
      activeProps={{
        className:
          "nav-link is-active font-mono-tag text-[11px] uppercase tracking-[0.2em] text-foreground",
      }}
    >
      {children}
    </Link>
  );
}

function RootLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Cursor />
      <Grain />
      <ScrollProgress />
      <PageTransition />

      <header className="sticky top-0 z-40 border-b-[1.5px] border-foreground bg-background/95 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6 sm:py-4">
          <Link to="/" className="inline-flex items-baseline gap-2">
            <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
              §
            </span>
            <span className="font-mono-tag text-sm font-semibold uppercase tracking-[0.15em]">
              {profile.handle}
            </span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <NavLink to="/" exact>
              Home
            </NavLink>
            <NavLink to="/projects">Work</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
          <MobileNav />
        </nav>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-5 sm:px-6">
        <Outlet />
      </main>

      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
