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
      className="relative px-3 py-2 font-mono-tag text-[11px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-foreground hover:after:scale-x-100"
      activeProps={{ className: "text-foreground after:scale-x-100" }}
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

      <header className="sticky top-0 z-40 border-b border-foreground/12 bg-background/80 backdrop-blur-xl">
        <div className="site-container flex h-16 items-center gap-4 sm:h-[4.5rem]">
          <Link
            to="/"
            aria-label={`${profile.name} — home`}
            className="group inline-flex min-w-0 items-center gap-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-foreground font-display text-xs tracking-[-0.02em] text-background transition-colors duration-300 group-hover:bg-accent group-hover:text-primary-foreground">
              AK
            </span>
            <span className="hidden min-w-0 leading-none sm:block">
              <span className="block truncate font-grotesk text-sm font-semibold tracking-[-0.03em]">
                {profile.name}
              </span>
              <span className="mt-1.5 block font-mono-tag text-[9px] uppercase tracking-[0.16em] text-ink-faint">
                Engineer · Builder
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="ml-auto hidden items-center gap-1 md:flex"
          >
            {standardNavigation.map((item) => (
              <NavLink key={item.to} item={item} />
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3 md:ml-6">
            {contactItem && (
              <Link
                to={contactItem.to}
                activeOptions={contactItem.exact ? { exact: true } : undefined}
                className="group hidden h-10 items-center gap-2 rounded-md border border-foreground/15 px-4 font-mono-tag text-[10px] font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent md:inline-flex"
                activeProps={{ className: "border-accent text-accent" }}
              >
                Start a conversation
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
            <MobileNav />
          </div>
        </div>
      </header>

      <main
        ref={mainRef}
        tabIndex={-1}
        aria-label="Main content"
        className="site-container relative z-10 flex-1"
      >
        <Outlet />
      </main>

      {location.pathname !== "/" && <Footer />}
      <Toaster richColors position="top-right" />
    </div>
  );
}
