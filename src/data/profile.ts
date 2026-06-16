import {
  Github,
  Twitter,
  Linkedin,
  Instagram,
  BookOpen,
  Mail,
  Building2,
  Brain,
  GitMerge,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type SocialIcon = "github" | "twitter" | "linkedin" | "instagram" | "medium" | "mail";

export const SOCIAL_ICON_MAP: Record<SocialIcon, LucideIcon> = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
  medium: BookOpen,
  mail: Mail,
};

export const profile = {
  name: "Aniket Kumar",
  handle: "threatthriver",
  initials: "AK",
  indexLabel: "Index 2026",
  bio: "Building AI systems and modern web products. Currently working on Senderwire. Interested in LLMs, scalable systems, and real-world impact.",
  shortBio:
    "Engineer building AI systems and modern web products at SenderWire.",
  tagline:
    "Engineer, founder, and product builder — I design AI systems and modern web products that actually ship.",
  location: "Ranchi, India",
  email: "aniket@senderwire.com",
  org: "SenderWire",
  funFact: "Founded an AI startup at 18",
  askMeAbout: ["Generative AI", "Building Startups", "Python", "Next.js"],
  cvUrl: "https://github.com/threatthriver",
} as const;

export const socials: Array<{ label: string; href: string; icon: SocialIcon }> = [
  { label: "GitHub", href: "https://github.com/threatthriver", icon: "github" },
  { label: "Twitter", href: "https://twitter.com/AniketKuma17903", icon: "twitter" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aniket-kumar-59764025b/",
    icon: "linkedin",
  },
  { label: "Instagram", href: "https://instagram.com/threatthriver", icon: "instagram" },
  { label: "Medium", href: "https://medium.com/@threatthriver", icon: "medium" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" },
];

export const currently: Array<{
  index: string;
  title: string;
  description: string;
  icon: "building" | "learning" | "collab" | "inference";
}> = [
  {
    index: "01",
    title: "Working on",
    description: "SenderWire — building the future of AI social media.",
    icon: "building",
  },
  {
    index: "02",
    title: "Learning",
    description: "Model Context Protocol (MCP) & multi-agent orchestration.",
    icon: "learning",
  },
  {
    index: "03",
    title: "Open to collab on",
    description: "Innovative open-source generative AI projects.",
    icon: "collab",
  },
  {
    index: "04",
    title: "Looking for help with",
    description: "Scaling AI inference and GPU optimisation.",
    icon: "inference",
  },
];

export const CURRENTLY_ICON_MAP = {
  building: Building2,
  learning: Brain,
  collab: GitMerge,
  inference: Zap,
} as const satisfies Record<(typeof currently)[number]["icon"], LucideIcon>;

export const skills = {
  languages: ["Python", "TypeScript", "JavaScript", "Kotlin", "Java", "Dart"],
  frameworks: [
    "Next.js",
    "React",
    "React Native",
    "TanStack",
    "Vite",
    "TailwindCSS",
    "Tauri",
    "Three.js",
    "FastAPI",
    "Flask",
    "Django",
  ],
  aiml: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "Pandas", "NumPy", "OpenCV"],
  cloudInfra: [
    "Firebase",
    "Supabase",
    "Docker",
    "Vercel",
    "Render",
    "Nginx",
    "GitHub Actions",
  ],
} as const;

export const achievements: Array<{ label: string; description: string; href: string }> = [
  {
    label: "Pull Shark",
    description: "Opened pull requests that got merged.",
    href: "https://github.com/threatthriver?achievement=pull-shark&tab=achievements",
  },
  {
    label: "YOLO",
    description: "Pushed commits straight to main.",
    href: "https://github.com/threatthriver?achievement=yolo&tab=achievements",
  },
  {
    label: "Quickdraw",
    description: "Closed a pull request within 5 minutes of opening.",
    href: "https://github.com/threatthriver?achievement=quickdraw&tab=achievements",
  },
];

export const stats = {
  followers: 13,
  following: 16,
  publicRepos: 19,
  yearsBuilding: 6,
} as const;
