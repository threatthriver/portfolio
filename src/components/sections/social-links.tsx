import { ArrowUpRight } from "lucide-react";
import { SOCIAL_ICON_MAP, type SocialIcon } from "@/data/profile";
import { cn } from "@/lib/utils";

interface Social {
  label: string;
  href: string;
  icon: SocialIcon;
}

interface SocialLinksProps {
  size?: "sm" | "md" | "list";
  tone?: "light" | "dark";
  links?: readonly Social[];
  className?: string;
}

export function SocialLinks({
  size = "sm",
  tone = "light",
  links = [],
  className,
}: SocialLinksProps) {
  const dark = tone === "dark";

  if (size === "list") {
    return (
      <ul className={cn("divide-y divide-border", className)}>
        {links.map((social) => {
          const Icon = SOCIAL_ICON_MAP[social.icon];
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className={cn(
                  "group flex items-center justify-between py-3 text-sm font-medium transition-colors",
                  dark
                    ? "text-white/80 hover:text-white"
                    : "text-foreground hover:text-accent"
                )}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="h-4 w-4 text-ink-faint transition-colors group-hover:text-accent" />
                  <span>{social.label}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  if (size === "md") {
    return (
      <ul className={cn("grid gap-3 sm:grid-cols-2", className)}>
        {links.map((social) => {
          const Icon = SOCIAL_ICON_MAP[social.icon];
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className={cn(
                  "group flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors",
                  dark
                    ? "border-white/15 bg-white/5 text-white hover:border-white/35"
                    : "border-border bg-background text-foreground hover:border-accent hover:bg-accent-tint/50"
                )}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="h-4 w-4 text-ink-soft transition-colors group-hover:text-accent" />
                  {social.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((social) => {
        const Icon = SOCIAL_ICON_MAP[social.icon];
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${social.label} (opens in a new tab)`}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
                dark
                  ? "border-white/20 bg-white/5 text-white hover:bg-white hover:text-foreground"
                  : "border-border bg-surface text-foreground hover:border-accent hover:text-accent"
              )}
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
