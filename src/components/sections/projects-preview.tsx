import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import { ProjectCard } from "@/components/sections/project-card";
import { highlightedProjects, projects } from "@/data/projects";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectsPreview() {
  return (
    <section className="py-12 sm:py-16">
      <SectionReveal
        index="05"
        label="Selected work"
        title="Things I've built"
        description="A few highlights — see the full archive on the projects page."
      />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {highlightedProjects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={i + 1}
            delay={i * 0.07}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start gap-4 border-t-[1.5px] border-foreground pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
          {highlightedProjects.length} of {projects.length} — see all
        </p>
        <Link
          to="/projects"
          data-cursor="drag"
          className={cn(
            buttonVariants({ variant: "outline", size: "md" }),
            "ink-btn ink-btn-outline"
          )}
        >
          <span className="relative z-10 inline-flex items-center gap-2">
            Full archive <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
