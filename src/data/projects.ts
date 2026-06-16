export type ProjectLanguage =
  | "TypeScript"
  | "JavaScript"
  | "Python"
  | "HTML"
  | "CSS"
  | "Jupyter Notebook"
  | "Shell"
  | "Markdown";

export interface Project {
  name: string;
  description: string;
  language: ProjectLanguage;
  stars: number;
  url: string;
  year: number;
}

const repoUrl = (name: string) => `https://github.com/threatthriver/${name}`;

export const projects: Project[] = [
  {
    name: "symphony-pro-studio",
    description: "A studio app for composing and producing with the Symphony Pro workflow.",
    language: "JavaScript",
    stars: 1,
    url: repoUrl("symphony-pro-studio"),
    year: 2026,
  },
  {
    name: "opendex",
    description: "An open index of curated entries — a lightweight, browseable directory.",
    language: "HTML",
    stars: 0,
    url: repoUrl("opendex"),
    year: 2026,
  },
  {
    name: "Studyverse",
    description: "A study-focused app surface for organising learning sessions and resources.",
    language: "TypeScript",
    stars: 0,
    url: repoUrl("Studyverse"),
    year: 2026,
  },
  {
    name: "x64-browser",
    description: "A custom-built browser project exploring low-level web engine concepts.",
    language: "TypeScript",
    stars: 5,
    url: repoUrl("x64-browser"),
    year: 2026,
  },
  {
    name: "threatthriver",
    description: "Profile README — auto-generated stats, trophies, and tech-stack badges.",
    language: "Markdown",
    stars: 1,
    url: repoUrl("threatthriver"),
    year: 2025,
  },
  {
    name: "fictional-fortnight",
    description: "A short-form experimental project shipped during a two-week build sprint.",
    language: "TypeScript",
    stars: 0,
    url: repoUrl("fictional-fortnight"),
    year: 2025,
  },
  {
    name: "studyclone",
    description: "A clone-style study app exploring UI patterns and offline-first behaviour.",
    language: "TypeScript",
    stars: 0,
    url: repoUrl("studyclone"),
    year: 2025,
  },
  {
    name: "productive-browser",
    description: "A productivity-oriented browser shell with focused-work affordances.",
    language: "TypeScript",
    stars: 1,
    url: repoUrl("productive-browser"),
    year: 2025,
  },
  {
    name: "os-media",
    description: "An operating-system-flavoured media exploration interface.",
    language: "JavaScript",
    stars: 0,
    url: repoUrl("os-media"),
    year: 2025,
  },
  {
    name: "solid-system",
    description: "A solid, opinionated system of UI patterns and conventions for the stack.",
    language: "JavaScript",
    stars: 2,
    url: repoUrl("solid-system"),
    year: 2025,
  },
  {
    name: "TaxAIDEMO",
    description: "A demo of an AI-assisted tax workflow — extraction, classification, and review.",
    language: "TypeScript",
    stars: 0,
    url: repoUrl("TaxAIDEMO"),
    year: 2025,
  },
  {
    name: "supernova",
    description: "An experimental project exploring a new shape for a familiar product idea.",
    language: "TypeScript",
    stars: 0,
    url: repoUrl("supernova"),
    year: 2025,
  },
  {
    name: "lightfolio",
    description: "A lightweight portfolio template — small surface area, fast load.",
    language: "TypeScript",
    stars: 0,
    url: repoUrl("lightfolio"),
    year: 2025,
  },
  {
    name: "XenArcAI-i1",
    description: "A first-iteration AI model artefact and accompanying scaffolding.",
    language: "Python",
    stars: 2,
    url: repoUrl("XenArcAI-i1"),
    year: 2025,
  },
  {
    name: "odysee",
    description:
      "High-performance multi-modal deep learning framework optimised for Apple Silicon. Process 4M+ tokens, handle text and images seamlessly, with Metal acceleration and memory-efficient routing.",
    language: "Python",
    stars: 4,
    url: repoUrl("odysee"),
    year: 2025,
  },
  {
    name: "titan-forge",
    description: "A forging-ground for experimental model training and evaluation runs.",
    language: "Python",
    stars: 1,
    url: repoUrl("titan-forge"),
    year: 2025,
  },
  {
    name: "lmx-m1",
    description: "A first-iteration LLM experimentation harness.",
    language: "Python",
    stars: 1,
    url: repoUrl("lmx-m1"),
    year: 2025,
  },
  {
    name: "odysee-react",
    description: "A React surface for the Odysee multi-modal framework.",
    language: "TypeScript",
    stars: 1,
    url: repoUrl("odysee-react"),
    year: 2025,
  },
  {
    name: "LLAMA-2_7B",
    description: "Experiments and notebooks working with the LLaMA-2 7B model.",
    language: "Jupyter Notebook",
    stars: 1,
    url: repoUrl("LLAMA-2_7B"),
    year: 2024,
  },
];

export const highlightedProjects: Project[] = [
  projects.find((p) => p.name === "odysee")!,
  projects.find((p) => p.name === "x64-browser")!,
  projects.find((p) => p.name === "symphony-pro-studio")!,
  projects.find((p) => p.name === "Studyverse")!,
  projects.find((p) => p.name === "supernova")!,
];
