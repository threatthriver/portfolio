import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SectionHeading } from "@/components/sections/section-heading";
import { projects, type Project, type ProjectLanguage } from "@/data/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

async function fetchProjects(): Promise<Project[]> {
  return Promise.resolve(projects);
}

const LANGUAGES: Array<"All" | ProjectLanguage> = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.language))).sort(),
];

function ProjectsPage() {
  const { data } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>("All");

  const availableProjects = data ?? projects;
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return availableProjects.filter((project) => {
      const matchesQuery =
        normalizedQuery === "" ||
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery);
      const matchesLanguage = language === "All" || project.language === language;
      return matchesQuery && matchesLanguage;
    });
  }, [availableProjects, language, query]);

  const hasFilters = query.trim() !== "" || language !== "All";

  return (
    <section>
      <SectionHeading
        as="h1"
        title="Projects"
        description={`A complete archive of ${availableProjects.length} products, experiments, and repositories.`}
      />

      <div className="mb-10 flex flex-col gap-4">
        <input
          id="project-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search projects..."
          autoComplete="off"
          aria-label="Search projects"
          className="h-10 w-full rounded-md border border-[#e6e5e0] bg-[#fdfdfc] px-3 text-[15px] text-[#21201c] outline-none transition placeholder:text-[#8d8d86] focus:border-[#8d8d86]"
        />
        <div className="flex flex-wrap gap-x-3 gap-y-2 text-[14px]">
          {LANGUAGES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={language === option}
              onClick={() => setLanguage(option)}
              className={cn(
                "transition-colors",
                language === option
                  ? "prose-link font-medium text-[#21201c]"
                  : "text-[#63635e] hover:text-[#21201c]"
              )}
            >
              {option}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLanguage("All");
              }}
              className="ml-auto text-[#8d8d86] hover:text-[#21201c]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-[16px] text-[#63635e]">
          No projects match your search.
        </p>
      ) : (
        <div className="flex flex-col gap-5 sm:gap-1">
          {filtered.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="list-row flex flex-col no-underline"
            >
              <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="break-words text-[16px] font-normal leading-[1.5] text-[#21201c]">
                  {project.name}
                </span>
                <span className="shrink-0 text-[13px] text-[#8d8d86] sm:text-[14px]">
                  {project.language} · {project.year}
                </span>
              </span>
              <span className="text-[16px] font-normal leading-[1.5] text-[#63635e]">
                {project.description}
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
