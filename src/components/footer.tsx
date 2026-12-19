import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/sections/social-links";
import { navigation } from "@/data/navigation";
import { profile, socials } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-foreground/12 sm:mt-28">
      <div className="site-container py-14 sm:py-20">
        <div className="editorial-grid">
          <div className="col-span-12 lg:col-span-6">
            <p className="section-index">
              <span>FS</span>
              <span>An independent signal from {profile.location}</span>
            </p>
            <p className="mt-6 max-w-xl font-display text-5xl leading-[0.9] tracking-[-0.01em] sm:text-6xl">
              Building thoughtful systems for the
              <span className="font-serif-accent lowercase italic text-accent"> real world.</span>
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="col-span-6 lg:col-span-3"
          >
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              Navigate
            </p>
            <ul className="mt-5 space-y-1">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={item.exact ? { exact: true } : undefined}
                    className="group inline-flex items-center gap-2 py-1 font-grotesk text-lg font-medium tracking-[-0.03em] transition-colors hover:text-accent"
                    activeProps={{ className: "text-foreground" }}
                    inactiveProps={{ className: "text-ink-soft" }}
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 lg:col-span-3">
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              Find me online
            </p>
            <div className="mt-5">
              <SocialLinks size="list" links={socials} />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-foreground/12 pt-6 font-mono-tag text-[9px] uppercase tracking-[0.14em] text-ink-faint sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. Built with care.</p>
          <p>Anton · Instrument Serif · IBM Plex Mono</p>
        </div>
      </div>
    </footer>
  );
}
