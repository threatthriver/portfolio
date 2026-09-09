import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/sections/social-links";
import { navigation } from "@/data/navigation";
import { profile, socials } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 mt-16 px-2 sm:mt-24 sm:px-3">
      <div className="overflow-hidden rounded-t-[2rem] bg-foreground text-bone sm:rounded-t-[3rem]">
        <div className="site-container py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr_0.8fr] lg:gap-14">
            <div>
              <p className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.16em] text-bone/65">
                An independent signal from {profile.location}
              </p>
              <p className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl">
                Building thoughtful systems for the
                <span className="font-serif-accent font-normal italic text-signal"> real world.</span>
              </p>
            </div>

            <div>
              <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-bone/65">Navigate</p>
              <ul className="mt-4 space-y-2">
                {navigation.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      activeOptions={item.exact ? { exact: true } : undefined}
                      className="group inline-flex items-center gap-2 rounded-full py-1 font-display text-lg transition-colors hover:text-bone"
                      activeProps={{ className: "text-bone" }}
                      inactiveProps={{ className: "text-bone/70" }}
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-bone/65">Find me online</p>
              <div className="mt-4 [&_a]:border-bone/20 [&_a]:text-bone [&_a:hover]:border-signal [&_a:hover]:text-signal">
                <SocialLinks tone="dark" size="list" links={socials} />
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-bone/15 pt-6 font-mono-tag text-[9px] uppercase tracking-[0.14em] text-bone/65 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {profile.name}. Built with care.</p>
            <p>Space Grotesk · Instrument Serif · IBM Plex Mono</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
