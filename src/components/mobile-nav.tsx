import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SocialLinks } from "@/components/sections/social-links";
import { navigation } from "@/data/navigation";
import { profile, socials } from "@/data/profile";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(true);

  const closeMenu = (shouldRestoreFocus: boolean) => {
    restoreFocus.current = shouldRestoreFocus;
    setOpen(false);
  };

  useEffect(() => {
    restoreFocus.current = false;
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (restoreFocus.current) trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => {
          restoreFocus.current = true;
          setOpen(true);
        }}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-paper text-foreground transition-colors hover:border-accent hover:bg-accent-tint md:hidden"
      >
        <Menu className="h-4 w-4" />
      </button>

      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-nav-panel"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial={reduceMotion ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[90] overflow-y-auto bg-surface border border-foreground/15 text-bone md:hidden"
        >
          <div className="flex min-h-full flex-col px-5 pb-8 pt-4 sm:px-7">
            <div className="flex items-center justify-between border-b border-bone/15 pb-4">
              <Link
                to="/"
                onClick={() => closeMenu(location.pathname === "/")}
                className="inline-flex items-center gap-2.5 rounded-full"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-signal font-display text-sm font-bold text-signal-foreground">
                  AK
                </span>
                <span className="font-display text-base font-semibold tracking-[-0.04em]">
                  {profile.name}
                </span>
              </Link>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => closeMenu(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/20 text-bone transition-colors hover:bg-bone hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="py-8">
              <ul>
                {navigation.map((item) => (
                  <li key={item.to} className="border-b border-bone/15">
                    <Link
                      to={item.to}
                      activeOptions={item.exact ? { exact: true } : undefined}
                      onClick={() => closeMenu(location.pathname === item.to)}
                      className="group flex items-center justify-between gap-5 rounded-lg py-5 transition-colors hover:text-bone"
                      activeProps={{ className: "text-bone" }}
                      inactiveProps={{ className: "text-bone/65" }}
                    >
                      <span className="font-display text-[clamp(2.5rem,13vw,5rem)] font-semibold leading-none tracking-[-0.065em]">
                        {item.label}
                      </span>
                      <span className="flex items-center gap-2 font-mono-tag text-[10px] uppercase tracking-[0.16em]">
                        {item.index}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto grid gap-7 pt-8 sm:grid-cols-2 sm:items-end">
              <div>
                <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-bone/65">Elsewhere</p>
                <div className="mt-3 [&_a]:border-bone/20 [&_a]:text-bone [&_a:hover]:border-signal [&_a:hover]:text-signal">
                  <SocialLinks tone="dark" size="sm" links={socials} />
                </div>
              </div>
              <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-bone/65 sm:text-right">
                © {new Date().getFullYear()} {profile.handle}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
