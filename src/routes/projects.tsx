import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Layers3, LockKeyhole, RotateCcw, Search, SearchX } from "lucide-react";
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
const VISIBILITY = ["All", "Public", "Private"] as const;
const years = projects.map((project) => project.year);
const YEAR_RANGE = `${Math.min(...years)}—${Math.max(...years)}`;

function ProjectsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>("All");
  const [visibility, setVisibility] = useState<(typeof VISIBILITY)[number]>("All");

  const availableProjects = data ?? projects;
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return availableProjects.filter((project) => {
      const matchesQuery =
        normalizedQuery === "" ||
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery);
      const matchesLanguage = language === "All" || project.language === language;
      const matchesVisibility =
        visibility === "All" ||
        (visibility === "Private" ? Boolean(project.private) : !project.private);
      return matchesQuery && matchesLanguage && matchesVisibility;
    });
  }, [availableProjects, language, query, visibility]);

  const total = availableProjects.length;
  const hasFilters = query.trim() !== "" || language !== "All" || visibility !== "All";
  const clearFilters = () => {
    setQuery("");
    setLanguage("All");
    setVisibility("All");
  };

  return (
    <section className="pb-12 pt-16 sm:pb-20 sm:pt-24">
      <SectionHeading
        index="A01"
        label="Project archive"
        as="h1"
        size="page"
        title={
          <>
            All <span className="text-accent">work</span>
          </>
        }
        description="A searchable record of products, experiments, and repositories — from quick studies to systems built for the long haul."
      />

      <dl className="mt-10 grid grid-cols-3 overflow-hidden rounded-2xl border border-foreground/15 bg-paper/75 sm:mt-14">
        <ArchiveStat label="Projects" value={`${total}`} />
        <ArchiveStat label="Languages" value={`${LANGUAGES.length - 1}`} />
        <ArchiveStat label="Timeline" value={YEAR_RANGE} />
      </dl>

      <div className="mt-6 rounded-[2rem] bg-surface border border-foreground/15 p-5 text-bone sm:p-7 lg:p-8">
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <label
              htmlFor="project-search"
              className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.14em] text-bone/65"
            >
              Search the archive
            </label>
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-signal" />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Project name or idea…"
                autoComplete="off"
                className="w-full rounded-full border border-bone/15 bg-bone/5 py-3.5 pl-11 pr-4 text-sm text-bone outline-none transition placeholder:text-bone/60 focus:border-signal focus:ring-4 focus:ring-signal/10"
              />
            </div>
          </div>

          <fieldset className="lg:col-span-7">
            <legend className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.14em] text-bone/65">
              Language
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {LANGUAGES.map((option) => {
                const active = language === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    aria-controls="project-results"
                    onClick={() => setLanguage(option)}
                    className={filterClass(active)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="lg:col-span-12">
            <legend className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.14em] text-bone/65">
              Repository visibility
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {VISIBILITY.map((option) => {
                const active = visibility === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={active}
                    aria-controls="project-results"
                    onClick={() => setVisibility(option)}
                    className={filterClass(active)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="mt-8 flex min-h-10 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="inline-flex items-center gap-2 font-mono-tag text-[10px] uppercase tracking-[0.13em] text-ink-soft"
        >
          <Layers3 className="h-4 w-4 text-accent" />
          Showing {filtered.length} of {total} projects
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em] text-ink-soft transition-colors hover:bg-paper hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>

      <div id="project-results" className="mt-6">
        {isLoading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading projects">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-[30rem] animate-pulse rounded-[1.6rem] bg-paper" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="grid min-h-80 place-items-center rounded-[2rem] border border-dashed border-foreground/20 bg-surface/60 p-8 text-center">
            <div>
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-tint text-accent">
                <SearchX className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.045em]">No matching signal</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
                Try a different keyword, language, or visibility setting.
              </p>
              <button type="button" onClick={clearFilters} className="mt-5 rounded-full bg-surface border border-foreground/15 px-5 py-3 font-mono-tag text-[10px] uppercase tracking-[0.12em] text-bone transition-colors hover:bg-accent">
                Reset the archive
              </button>
            </div>
          </div>
        ) : (
          <section aria-labelledby="project-results-title">
            <h2 id="project-results-title" className="sr-only">
              Project results
            </h2>
            <ul className="border-t border-foreground/20">
              {filtered.map((project, index) => (
                <li key={project.name}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub (opens in a new tab)`}
                    className="group grid grid-cols-12 items-baseline gap-4 border-b border-foreground/20 py-5 transition-[padding,background-color] duration-500 hover:bg-foreground/[0.04] hover:pl-4 sm:py-6"
                  >
                    <span className="col-span-2 font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-faint sm:col-span-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="col-span-10 min-w-0 sm:col-span-6">
                      <span className="block break-words font-display text-[clamp(1.8rem,4.6vw,4rem)] leading-[0.9] transition-colors group-hover:text-accent">
                        {project.name}
                      </span>
                      <span className="mt-2 block max-w-lg text-sm leading-relaxed text-ink-soft">
                        {project.description}
                      </span>
                    </span>
                    <span className="col-span-6 col-start-3 inline-flex items-center gap-2 font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-soft sm:col-span-3 sm:col-start-auto">
                      {project.private && <LockKeyhole className="h-3 w-3" />}
                      {project.language} ▪ {project.year}
                    </span>
                    <span className="col-span-4 flex justify-end sm:col-span-2">
                      <ArrowUpRight className="h-6 w-6 text-ink-faint transition-all duration-300 group-hover:rotate-45 group-hover:text-accent" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </section>
  );
}

function filterClass(active: boolean) {
  return cn(
    "rounded-full border px-3 py-2 font-mono-tag text-[9px] font-medium uppercase tracking-[0.1em] transition-colors",
    active
      ? "border-signal bg-signal text-signal-foreground"
      : "border-bone/15 bg-bone/5 text-bone/65 hover:border-bone/40 hover:text-bone"
  );
}

function ArchiveStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-foreground/10 p-4 first:border-l-0 sm:p-5">
      <dt className="font-mono-tag text-[8px] uppercase tracking-[0.12em] text-ink-faint sm:text-[9px]">{label}</dt>
      <dd className="mt-1.5 font-display text-lg font-semibold tracking-[-0.04em] sm:text-2xl">{value}</dd>
    </div>
  );
}
