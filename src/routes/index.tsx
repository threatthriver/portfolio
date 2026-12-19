import { createFileRoute } from "@tanstack/react-router";
import {
  JettClients,
  JettHero,
  JettIntro,
  JettJournal,
  JettMarquee,
  JettTalk,
  JettWork,
} from "@/components/jett/jett-home";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <JettHero />
      <JettIntro />
      <JettWork />
      <JettMarquee text="Train small, ship fast" />
      <JettClients />
      <JettJournal />
      <JettTalk />
    </>
  );
}
