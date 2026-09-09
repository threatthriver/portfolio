import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import { ProjectCard } from "@/components/sections/project-card";
import { buttonVariants } from "@/components/ui/button-variants";
import { highlightedProjects, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectsPreview() {
  return (
    <section className="section-space">
      <SectionReveal
        index="03"
        label="Selected work"
        title={
          <>
            Built to leave the <span className="font-serif-accent font-normal italic text-accent">prototype.</span>
          </>
        }
        description="Selected experiments, products, and systems from a growing body of work."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12 sm:mt-14">
        {highlightedProjects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index + 1}
            delay={Math.min(index * 0.05, 0.2)}
            featured={index < 2}
            className={cn(
              "md:col-span-1",
              index < 2 ? "lg:col-span-6" : "lg:col-span-4"
            )}
          />
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-5 rounded-[2rem] bg-signal p-6 text-signal-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="font-mono-tag text-[9px] font-medium uppercase tracking-[0.14em] opacity-60">
            The wider archive
          </p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">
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
