import { createFileRoute } from "@tanstack/react-router";
import { Marquee } from "@/components/effects/marquee";
import { About } from "@/components/sections/about";
import { ContactCta } from "@/components/sections/contact-cta";
import { Currently } from "@/components/sections/currently";
import { Hero } from "@/components/sections/hero";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { TechStack } from "@/components/sections/tech-stack";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const MARQUEE_ITEMS = [
  profile.name,
  profile.org,
  profile.location,
  `@${profile.handle}`,
  "AI systems",
  "Modern web",
  "Open source",
  ...profile.askMeAbout,
];

function HomePage() {
  return (
    <>
      <Hero />
      <Currently />
      <ProjectsPreview />
      <About />
      <TechStack />
      <Marquee items={MARQUEE_ITEMS} speed={42} />
      <ContactCta />
    </>
  );
}
