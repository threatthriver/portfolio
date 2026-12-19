import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, MapPin, Send } from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { SocialLinks } from "@/components/sections/social-links";
import { profile, socials } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="pb-12 pt-16 sm:pb-20 sm:pt-24">
      <SectionHeading
        index="C01"
        label="Open channel"
        as="h1"
        size="page"
        title={
          <>
            Say <span className="text-accent">hello</span>
          </>
        }
        description="Have a project, open-source idea, or difficult system to think through? Reach out on any of the channels below."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-12 sm:mt-14">
        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-surface border border-foreground/15 p-6 text-bone sm:p-8 lg:col-span-5"
        >
          <span aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[34px] border-accent" />
          <div className="relative flex h-full min-h-[26rem] flex-col">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-signal text-signal-foreground">
                <Send className="h-5 w-5" />
              </span>
              <h2 className="mt-7 font-display text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-5xl">
                The best work starts with a clear
                <span className="font-serif-accent font-normal italic text-signal"> brief.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/60">{profile.shortBio}</p>
            </div>

            <dl className="mt-10 space-y-3 border-t border-bone/15 pt-6">
              <ContactDetail icon={<MapPin className="h-4 w-4" />} label="Based in">
                {profile.location}
              </ContactDetail>
              <ContactDetail icon={<Building2 className="h-4 w-4" />} label="Building">
                {profile.org}
              </ContactDetail>
            </dl>
          </div>
        </motion.aside>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-[2rem] p-6 sm:p-8 lg:col-span-7 lg:p-10"
        >
          <div className="flex items-start justify-between gap-5 border-b border-foreground/15 pb-6">
            <div>
              <p className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-accent">Elsewhere</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">Connect online</h2>
            </div>
            <ArrowUpRight className="hidden h-5 w-5 text-accent sm:block" />
          </div>

          <div className="mt-7">
            <SocialLinks size="md" links={socials} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactDetail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-3 rounded-2xl bg-bone/5 p-4">
      <span className="mt-0.5 text-signal">{icon}</span>
      <div className="min-w-0">
        <dt className="font-mono-tag text-[8px] uppercase tracking-[0.12em] text-bone/65">{label}</dt>
        <dd className="mt-1 text-sm text-bone/80">{children}</dd>
      </div>
    </div>
  );
}
