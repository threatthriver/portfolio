import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index?: number;
  delay?: number;
}

export function ProjectCard({
  project,
  index,
  delay = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay }}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        data-cursor="drag"
        className="group block h-full"
      >
        <Card className="relative h-full overflow-hidden hover:hard-shadow">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-baseline gap-3">
                {index && (
                  <span className="relative inline-block h-4 w-7 font-mono-tag text-[10px] uppercase tracking-widest text-ink-soft">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key="num"
                        initial={{ y: 0, opacity: 1 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -8, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="absolute inset-0"
                      >
                        {String(index).padStart(2, "0")}
                      </motion.span>
                    </AnimatePresence>
                    <span className="invisible">{String(index).padStart(2, "0")}</span>
                    <span className="absolute inset-0 flex items-center justify-end text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      ↗
                    </span>
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold leading-none tracking-tight transition-all group-hover:translate-x-1">
                  {project.name}
                </h3>
              </div>
              <span className="font-mono-tag text-[10px] uppercase tracking-widest text-ink-soft transition-colors group-hover:text-foreground">
                Open ↗
              </span>
            </div>
            <p className="text-sm text-ink-soft">{project.description}</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-3 border-t-[1.5px] border-foreground/20 pt-4">
              <div className="flex flex-wrap items-center gap-2 font-mono-tag text-[10px] uppercase tracking-widest text-ink-soft">
                <span>{project.language}</span>
                <span>·</span>
                <span>{project.year}</span>
                {project.private && (
                  <span className="border-[1.5px] border-foreground/40 px-1.5 py-0.5 text-foreground/70">
                    Private
                  </span>
                )}
              </div>
              {project.stars > 0 ? (
                <Badge variant="muted" className="gap-1">
                  <Star className="h-3 w-3" /> {project.stars}
                </Badge>
              ) : (
                <span className="font-mono-tag text-[10px] uppercase tracking-widest text-ink-soft">
                  New
                </span>
              )}
            </div>
          </CardContent>

          <span
            aria-hidden
            className="pointer-events-none absolute -right-1 -top-1 h-0 w-0 border-l-[14px] border-t-[14px] border-l-transparent border-t-foreground transition-all duration-300 group-hover:h-7 group-hover:w-7"
          />
        </Card>
      </a>
    </motion.div>
  );
}

