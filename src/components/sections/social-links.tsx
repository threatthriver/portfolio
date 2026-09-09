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
      <ul className={cn("space-y-1", className)}>
        {links.map((social) => {
          const Icon = SOCIAL_ICON_MAP[social.icon];
          const external = social.icon !== "mail";
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={`${social.label}${external ? " (opens in a new tab)" : ""}`}
                data-cursor="drag"
                className={cn(
                  "group flex items-center justify-between rounded-xl border-b px-1 py-2.5 transition-colors",
                  dark
                    ? "border-bone/15 text-bone/70 hover:border-signal hover:text-bone"
                    : "border-foreground/15 text-ink-soft hover:border-accent hover:text-foreground"
                )}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.1em]">{social.label}</span>
                </span>
                <span aria-hidden className={cn("font-mono-tag text-xs transition-transform group-hover:translate-x-1", dark ? "text-signal" : "text-accent")}>
                  ↗
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  if (size === "md") {
    return (
      <ul className={cn("grid gap-2 sm:grid-cols-2", className)}>
        {links.map((social) => {
          const Icon = SOCIAL_ICON_MAP[social.icon];
          const external = social.icon !== "mail";
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={`${social.label}${external ? " (opens in a new tab)" : ""}`}
                data-cursor="drag"
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 font-mono-tag text-[10px] font-medium uppercase tracking-[0.1em] transition-all hover:-translate-y-0.5",
                  dark
                    ? "border-bone/15 bg-bone/5 text-bone hover:border-signal hover:bg-signal hover:text-foreground"
                    : "border-foreground/15 bg-surface text-foreground hover:border-accent hover:bg-accent-tint"
                )}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="h-4 w-4" /> {social.label}
                </span>
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">↗</span>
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
        const external = social.icon !== "mail";
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={`${social.label}${external ? " (opens in a new tab)" : ""}`}
              data-cursor="drag"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5",
                dark
                  ? "border-bone/20 bg-bone/5 text-bone hover:border-signal hover:bg-signal hover:text-foreground"
                  : "border-foreground/15 bg-surface text-foreground hover:border-accent hover:bg-accent hover:text-bone"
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
