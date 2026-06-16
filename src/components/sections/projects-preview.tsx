import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import { ProjectCard } from "@/components/sections/project-card";
import { highlightedProjects } from "@/data/projects";
import { buttonVariants } from "@/components/ui/button";

export function ProjectsPreview() {
  return (
    <section className="py-16">
      <SectionReveal
        index="05"
        label="Selected work"
        title="Things I've built"
        description="A few highlights — see the full archive on the projects page."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {highlightedProjects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={i + 1}
            delay={i * 0.07}
          />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between border-t-[1.5px] border-foreground pt-6">
        <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {highlightedProjects.length} of 19 — see all
        </p>
        <Link
          to="/projects"
          data-cursor="drag"
          className={buttonVariants({ variant: "outline", size: "md" })}
        >
          Full archive <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
