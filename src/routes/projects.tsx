import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProjectCard } from "@/components/sections/project-card";
import { projects, type Project, type ProjectLanguage } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

async function fetchProjects(): Promise<Project[]> {
  return Promise.resolve(projects);
}

const LANGUAGES: Array<"All" | ProjectLanguage> = [
  "All",
  "TypeScript",
  "JavaScript",
  "Python",
  "HTML",
  "CSS",
  "Jupyter Notebook",
  "Shell",
  "Markdown",
  "Dart",
  "Kotlin",
];

const VISIBILITY: Array<"All" | "Public" | "Private"> = [
  "All",
  "Public",
  "Private",
];

export function ProjectsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>("All");
  const [visibility, setVisibility] =
    useState<(typeof VISIBILITY)[number]>("All");

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((p) => {
      const matchesQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesLanguage = language === "All" || p.language === language;
      const matchesVisibility =
        visibility === "All" ||
        (visibility === "Private" ? !!p.private : !p.private);
      return matchesQuery && matchesLanguage && matchesVisibility;
    });
  }, [data, query, language, visibility]);

  const total = data?.length ?? projects.length;

  return (
    <section className="py-12 md:py-20">
      <SectionHeading
        index="05"
        label="Archive"
        title="All work"
        description={`${total} projects across ${new Set(
          (data ?? projects).map((p) => p.language)
        ).size} languages — a record of what I've built and shipped on GitHub.`}
      />

      <div className="mt-10 grid grid-cols-12 gap-6 border-y-[1.5px] border-foreground py-4">
        <div className="col-span-12 md:col-span-6">
          <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Search
          </p>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a project…"
              className="w-full border-b-[1.5px] border-foreground bg-transparent py-2 pl-7 pr-3 font-mono-tag text-sm uppercase tracking-widest outline-none focus:bg-foreground/5"
            />
          </div>
        </div>
        <div className="col-span-12 md:col-span-6">
          <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Language
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {LANGUAGES.map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={
                  language === l
                    ? "border-[1.5px] border-foreground bg-foreground px-2.5 py-1 font-mono-tag text-[10px] uppercase tracking-widest text-background"
                    : "border-[1.5px] border-foreground/40 px-2.5 py-1 font-mono-tag text-[10px] uppercase tracking-widest text-ink-soft transition-colors hover:border-foreground hover:text-foreground"
                }
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="col-span-12">
          <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Visibility
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {VISIBILITY.map((v) => (
              <button
                key={v}
                onClick={() => setVisibility(v)}
                className={
                  visibility === v
                    ? "border-[1.5px] border-foreground bg-foreground px-2.5 py-1 font-mono-tag text-[10px] uppercase tracking-widest text-background"
                    : "border-[1.5px] border-foreground/40 px-2.5 py-1 font-mono-tag text-[10px] uppercase tracking-widest text-ink-soft transition-colors hover:border-foreground hover:text-foreground"
                }
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
          {filtered.length} / {total} results
        </p>
        {(query || language !== "All" || visibility !== "All") && (
          <button
            onClick={() => {
              setQuery("");
              setLanguage("All");
              setVisibility("All");
            }}
            className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft underline underline-offset-4 hover:text-foreground"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="mt-6">
        {isLoading ? (
          <p className="text-sm text-ink-soft">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-ink-soft">
            No projects match those filters.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={i + 1}
                delay={i * 0.02}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
