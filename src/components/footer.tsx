import { Link } from "@tanstack/react-router";
import { profile, socials } from "@/data/profile";
import { SocialLinks } from "@/components/sections/social-links";

export function Footer() {
  return (
    <footer className="mt-24 border-t-[1.5px] border-foreground bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5">
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              § Colophon
            </p>
            <p className="mt-3 font-display text-2xl font-bold tracking-tight">
              {profile.name}
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {profile.shortBio}
            </p>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Index
            </p>
            <ul className="mt-3 space-y-1 font-mono-tag text-xs uppercase tracking-widest">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-4">
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Elsewhere
            </p>
            <div className="mt-3">
              <SocialLinks size="list" links={socials} />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-6 border-t-[1.5px] border-foreground pt-6">
          <p className="col-span-12 font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:col-span-6">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="col-span-12 font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:col-span-6 md:text-right">
            Set in Fraunces & Inter. Built with Vite + React + TanStack.
          </p>
        </div>
      </div>
    </footer>
  );
}
