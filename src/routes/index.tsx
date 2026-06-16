import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/hero";
import { Currently } from "@/components/sections/currently";
import { About } from "@/components/sections/about";
import { TechStack } from "@/components/sections/tech-stack";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { ContactCta } from "@/components/sections/contact-cta";
import { Marquee } from "@/components/effects/marquee";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const MARQUEE_ITEMS = [
  "Aniket Kumar",
  "Senderwire",
  "Ranchi, IN",
  "Threatthriver",
  "Index 2026",
  "AI · ML · Web",
  "Building in Public",
  "Open to OSS",
];

function HomePage() {
  return (
    <>
      <Hero />
      <Currently />
      <About />
      <TechStack />
      <ProjectsPreview />
      <Marquee items={MARQUEE_ITEMS} speed={50} />
      <ContactCta />
    </>
  );
}
