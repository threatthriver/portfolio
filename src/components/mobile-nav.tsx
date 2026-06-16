import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { profile, socials } from "@/data/profile";
import { SocialLinks } from "@/components/sections/social-links";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  exact?: boolean;
}

const NAV: NavItem[] = [
  { to: "/", label: "Home", exact: true },
  { to: "/projects", label: "Work" },
  { to: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-foreground bg-background text-foreground transition-colors hover:bg-foreground hover:text-background md:hidden"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[57px] z-30 bg-background md:hidden"
          >
            <nav
              aria-label="Primary"
              className="flex h-full flex-col gap-6 overflow-y-auto px-6 py-8"
            >
              <ul className="flex flex-col">
                {NAV.map((item, i) => (
                  <li
                    key={item.to}
                    className={cn(
                      "border-b-[1.5px] border-foreground",
                      i === 0 && "border-t-[1.5px]"
                    )}
                  >
                    <Link
                      to={item.to}
                      activeOptions={item.exact ? { exact: true } : undefined}
                      activeProps={{
                        className:
                          "flex items-baseline justify-between py-5 font-display text-3xl font-black tracking-tight text-foreground",
                      }}
                      className="flex items-baseline justify-between py-5 font-display text-3xl font-black tracking-tight text-ink-soft transition-colors hover:text-foreground"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em]">
                        / 0{i + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-6 pt-8">
                <div>
                  <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                    § Elsewhere
                  </p>
                  <div className="mt-3">
                    <SocialLinks size="sm" links={socials} />
                  </div>
                </div>
                <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                  © {new Date().getFullYear()} {profile.handle}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
