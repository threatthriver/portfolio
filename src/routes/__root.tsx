import { useEffect, useRef, type ReactNode } from "react";
import { Link, Outlet, createRootRoute, useLocation } from "@tanstack/react-router";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import { Toaster } from "sonner";
import { Grain } from "@/components/effects/grain";
import { PageTransition } from "@/components/effects/page-transition";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { TechnicalBackdrop } from "@/components/effects/technical-backdrop";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";
import { navigation, type NavigationItem } from "@/data/navigation";
import { profile } from "@/data/profile";

export const Route = createRootRoute({
  component: RootLayout,
});

function NavLink({ item, children }: { item: NavigationItem; children?: ReactNode }) {
  return (
    <Link
      to={item.to}
      activeOptions={item.exact ? { exact: true } : undefined}
      className="nav-link px-4 py-2 font-mono-tag text-[11px] font-medium uppercase tracking-[0.12em] transition-colors hover:text-foreground"
      activeProps={{ className: "is-active text-foreground" }}
      inactiveProps={{ className: "text-ink-soft" }}
    >
      {children ?? item.label}
    </Link>
  );
}

function RootLayout() {
  const location = useLocation();
  const lenis = useLenis();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(location.pathname);
  const hasMounted = useRef(false);
  const standardNavigation = navigation.filter((item) => !item.prominent);
  const contactItem = navigation.find((item) => item.prominent);

  useEffect(() => {
    const pathChanged = previousPath.current !== location.pathname;
    if (hasMounted.current && !pathChanged) return;

    hasMounted.current = true;
    previousPath.current = location.pathname;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "auto" });

    if (!pathChanged) return;
    const frameId = window.requestAnimationFrame(() => {
      const target = mainRef.current?.querySelector<HTMLElement>("h1") ?? mainRef.current;
      target?.setAttribute("tabindex", "-1");
      target?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [lenis, location.pathname]);

  return (
    <div className="flex min-h-screen flex-col text-foreground">
      <TechnicalBackdrop />
      <Grain />
      <ScrollProgress />
      <PageTransition />

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex h-16 w-full max-w-[77rem] items-center gap-3 rounded-full border border-foreground/15 bg-surface/90 px-2.5 shadow-float backdrop-blur-xl sm:px-3">
          <Link
            to="/"
            aria-label={`${profile.name} — home`}
            className="group inline-flex min-w-0 items-center gap-2.5 rounded-full pr-2"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-bold tracking-[-0.06em] text-bone transition-transform duration-300 group-hover:rotate-6">
              AK
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate font-display text-sm font-semibold leading-none tracking-[-0.03em]">
                {profile.name}
              </span>
              <span className="mt-1 block font-mono-tag text-[9px] uppercase tracking-[0.12em] text-ink-faint">
                Engineer · Builder
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="mx-auto hidden items-center rounded-full bg-paper/80 p-1 md:flex">
            {standardNavigation.map((item) => (
              <NavLink key={item.to} item={item} />
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            {contactItem && (
              <Link
                to={contactItem.to}
                activeOptions={contactItem.exact ? { exact: true } : undefined}
                className="group hidden h-10 items-center gap-2 rounded-full px-4 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em] text-bone transition-all hover:-translate-y-0.5 hover:bg-accent md:inline-flex"
                activeProps={{ className: "bg-accent" }}
                inactiveProps={{ className: "bg-foreground" }}
              >
                Start a conversation
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
            <MobileNav />
          </div>
        </div>
      </header>

      <main ref={mainRef} tabIndex={-1} aria-label="Main content" className="site-container relative z-10 flex-1">
        <Outlet />
      </main>

      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
