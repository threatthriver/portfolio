import { SOCIAL_ICON_MAP, type SocialIcon } from "@/data/profile";
import { cn } from "@/lib/utils";

interface Social {
  label: string;
  href: string;
  icon: SocialIcon;
}

interface SocialLinksProps {
  size?: "sm" | "md" | "list";
  links?: Social[];
  className?: string;
}

export function SocialLinks({ size = "sm", links = [], className }: SocialLinksProps) {
  if (size === "list") {
    return (
      <ul className={cn("space-y-2", className)}>
        {links.map((s) => {
          const Icon = SOCIAL_ICON_MAP[s.icon];
          return (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.icon === "mail" ? undefined : "_blank"}
                rel={s.icon === "mail" ? undefined : "noreferrer"}
                data-cursor="drag"
                className="group flex items-center justify-between border-b-[1.5px] border-foreground/30 py-2 transition-colors hover:border-foreground"
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono-tag text-xs uppercase tracking-widest">
                    {s.label}
                  </span>
                </span>
                <span className="font-mono-tag text-xs text-ink-soft transition-transform group-hover:translate-x-1 group-hover:text-foreground">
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
      <ul className={cn("flex flex-col gap-2", className)}>
        {links.map((s) => {
          const Icon = SOCIAL_ICON_MAP[s.icon];
          return (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.icon === "mail" ? undefined : "_blank"}
                rel={s.icon === "mail" ? undefined : "noreferrer"}
                className="inline-flex items-center gap-3 border-[1.5px] border-foreground bg-background px-4 py-2.5 font-mono-tag text-xs uppercase tracking-widest transition-all duration-200 hover:hard-shadow-sm"
              >
                <Icon className="h-4 w-4" />
                <span>{s.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((s) => {
        const Icon = SOCIAL_ICON_MAP[s.icon];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.icon === "mail" ? undefined : "_blank"}
              rel={s.icon === "mail" ? undefined : "noreferrer"}
              aria-label={s.label}
              className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-foreground bg-background text-foreground transition-all hover:bg-foreground hover:text-background"
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
