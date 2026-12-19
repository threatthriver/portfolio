import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import { buttonVariants } from "@/components/ui/button-variants";
import { highlightedProjects, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectsPreview() {
  return (
    <section className="editorial-section">
      <SectionReveal
        index="01"
        label="Selected work"
        title={
          <>
            Built to <span className="font-serif-accent lowercase italic text-accent">ship.</span>
          </>
        }
        description="Selected experiments, products, and systems from a growing body of work — hover a title to bring it forward."
      />

      <WorkIndex />

      <div className="mt-10 flex flex-col gap-5 border-t border-foreground/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono-tag text-[9px] font-medium uppercase tracking-[0.14em] text-ink-faint">
            The wider archive
          </p>
          <p className="mt-2 font-grotesk text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
            {projects.length} projects and counting.
          </p>
        </div>
        <Link
          to="/projects"
          data-cursor="drag"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Full archive <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function WorkIndex() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  return (
    <ul
      className="mt-12 border-t border-foreground/15 sm:mt-16"
      onMouseLeave={() => setActive(null)}
    >
      {highlightedProjects.map((project, index) => {
        const isActive = active === index;
        return (
          <li key={project.name}>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} project on GitHub (opens in a new tab)`}
              data-cursor="drag"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="group relative flex items-center gap-4 border-b border-foreground/15 py-6 transition-colors sm:gap-8 sm:py-8"
            >
              {/* red wash that fills from the left on hover */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 origin-left bg-accent/10"
                initial={false}
                animate={{ scaleX: isActive && !reduceMotion ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "left center" }}
              />

              <span className="relative z-10 w-10 shrink-0 font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="relative z-10 min-w-0 flex-1">
                <span
                  className={cn(
                    "block break-words font-display text-[clamp(2rem,6.5vw,4.5rem)] leading-[0.92] tracking-[-0.01em] transition-colors duration-300",
                    isActive ? "text-accent" : "text-foreground"
                  )}
                >
                  {project.name}
                </span>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.span
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="block overflow-hidden"
                    >
                      <span className="mt-3 block max-w-xl text-sm leading-relaxed text-ink-soft">
                        {project.description}
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>

              <span className="relative z-10 hidden shrink-0 flex-col items-end gap-1 text-right md:flex">
                <span className="inline-flex items-center gap-2 font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  {project.private && <LockKeyhole className="h-3 w-3" />}
                  {project.language}
                </span>
                <span className="font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  {project.year}
                </span>
              </span>

              <span
                className={cn(
                  "relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300",
                  isActive
                    ? "border-accent bg-accent text-primary-foreground"
                    : "border-foreground/20 text-foreground"
                )}
              >
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
