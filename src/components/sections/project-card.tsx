import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, LockKeyhole, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  delay?: number;
  featured?: boolean;
  className?: string;
}

const ART_DIRECTIONS = [
  {
    panel: "bg-accent text-bone",
    pill: "bg-signal text-signal-foreground",
    shape: "border-bone/25",
  },
  {
    panel: "bg-signal text-signal-foreground",
    pill: "bg-foreground text-bone",
    shape: "border-foreground/15",
  },
  {
    panel: "bg-foreground text-bone",
    pill: "bg-accent text-bone",
    shape: "border-bone/20",
  },
] as const;

export function ProjectCard({
  project,
  index,
  delay = 0,
  featured = false,
  className,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const displayIndex = index ?? 1;
  const art = ART_DIRECTIONS[(displayIndex - 1) % ART_DIRECTIONS.length];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className={cn("h-full", className)}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.name} project on GitHub (opens in a new tab)`}
        data-cursor="drag"
        className="group block h-full rounded-[1.6rem] focus-visible:outline-none"
      >
        <Card className="lift-card h-full overflow-hidden rounded-[1.6rem] p-1.5">
          <div
            className={cn(
              "relative overflow-hidden rounded-[1.25rem] p-5",
              featured ? "min-h-64 sm:min-h-72" : "min-h-52",
              art.panel
            )}
          >
            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className={cn("rounded-full px-3 py-1.5 font-mono-tag text-[9px] font-medium uppercase tracking-[0.12em]", art.pill)}>
                {project.language}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-current/20 bg-current/5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <span
              aria-hidden
              className="absolute bottom-[-0.2em] left-3 font-display text-[clamp(6rem,14vw,10rem)] font-semibold leading-none tracking-[-0.1em] opacity-[0.13]"
            >
              {String(displayIndex).padStart(2, "0")}
            </span>
            <span
              aria-hidden
              className={cn("absolute -bottom-16 -right-10 h-52 w-52 rounded-full border-[30px]", art.shape)}
            />
            <span
              aria-hidden
              className={cn("absolute right-10 top-1/2 h-20 w-20 -translate-y-1/2 rotate-45 border", art.shape)}
            />
          </div>

          <div className="flex min-h-56 flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 font-mono-tag text-[9px] uppercase tracking-[0.12em] text-ink-faint">
              <span>{project.year}</span>
              <span className="inline-flex items-center gap-1.5">
                <Github className="h-3.5 w-3.5" /> Repository
              </span>
            </div>
            <h3 className={cn(
              "mt-5 break-words font-display font-semibold leading-[0.98] tracking-[-0.055em] transition-colors group-hover:text-accent",
              featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
            )}>
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {project.description}
            </p>
            <div className="mt-auto flex items-center justify-between gap-4 border-t border-foreground/10 pt-5 font-mono-tag text-[9px] uppercase tracking-[0.11em] text-ink-soft">
              {project.private ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-2.5 py-1.5 text-foreground">
                  <LockKeyhole className="h-3 w-3" /> Private
                </span>
              ) : (
                <span>Public build</span>
              )}
              <span className="inline-flex items-center gap-1.5">
                {project.stars > 0 ? <><Star className="h-3.5 w-3.5 fill-current" /> {project.stars}</> : "Fresh"}
              </span>
            </div>
          </div>
        </Card>
      </a>
    </motion.article>
  );
}
