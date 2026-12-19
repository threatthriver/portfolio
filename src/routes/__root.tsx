import { useEffect, useRef } from "react";
import { Link, Outlet, createRootRoute, useLocation } from "@tanstack/react-router";
import { useLenis } from "lenis/react";
import { Toaster } from "sonner";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const location = useLocation();
  const lenis = useLenis();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(location.pathname);
  const hasMounted = useRef(false);
  const subLinks = navigation.filter((item) => item.to !== "/");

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
    <div className="min-h-screen bg-[#fdfdfc] text-[#21201c]">
      <div className="site-container pb-12 pt-20 sm:pb-32 sm:pt-28">
        <header className="mb-20 flex flex-wrap items-start justify-between gap-6 sm:mb-28">
          <div className="flex flex-col items-start">
            <Link
              to="/"
              className="text-[16px] font-medium leading-[1.5] text-[#21201c] no-underline"
            >
              {profile.name}
            </Link>
            <span className="text-[16px] font-medium leading-none text-[#63635e]">
              AI Engineer &amp; Founder
            </span>
          </div>

          <nav aria-label="Primary" className="flex flex-wrap items-center gap-4 text-[15px]">
            {subLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="transition-colors hover:text-[#21201c]"
                activeProps={{ className: "prose-link text-[#21201c]" }}
                inactiveProps={{ className: "text-[#63635e]" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main ref={mainRef} tabIndex={-1} aria-label="Main content">
          <Outlet />
        </main>
      </div>

      <Toaster richColors position="top-right" />
    </div>
  );
}
