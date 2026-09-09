import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, MapPin } from "lucide-react";
import { Magnetic } from "@/components/effects/magnetic";
import { SocialLinks } from "@/components/sections/social-links";
import { buttonVariants } from "@/components/ui/button-variants";
import { profile, socials, stats } from "@/data/profile";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-24">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 border-b border-foreground/20 pb-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="eyebrow">{profile.name} · Independent signal</p>
        <StatusBadge />
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="relative py-10 sm:py-14"
      >
        <span
          aria-hidden
          className="absolute right-[4%] top-[9%] hidden h-24 w-24 rounded-full bg-signal lg:block"
        />
        <h1 className="text-balance relative font-display text-[clamp(4rem,12.5vw,10.5rem)] font-semibold leading-[0.79] tracking-[-0.085em]">
          Building useful
          <span className="relative block text-accent">
            <span className="font-serif-accent font-normal italic tracking-[-0.045em]">
              intelligence
            </span>
          </span>
          <span className="block">for real life.</span>
        </h1>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] border border-foreground/15 bg-surface/75 p-6 shadow-[0_18px_60px_hsl(var(--ink-deep)/0.06)] sm:p-8 lg:col-span-7"
        >
          <p className="max-w-2xl font-display text-2xl font-medium leading-tight tracking-[-0.04em] sm:text-3xl">
            {profile.tagline}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link
                to="/projects"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Explore the work <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Start a conversation
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Aniket's GitHub profile (opens in a new tab)"
                className={buttonVariants({ variant: "ghost", size: "lg" })}
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-foreground p-6 text-bone sm:p-8 lg:col-span-5"
        >
          <span
            aria-hidden
            className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[32px] border-accent"
          />
          <div className="relative flex h-full min-h-72 flex-col">
            <div className="flex items-start justify-between gap-5">
              <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-bone/65">
                Current signal
              </p>
              <ArrowDownRight className="h-5 w-5 text-signal" />
            </div>
            <div className="my-auto py-10">
              <p className="font-serif-accent text-5xl italic leading-none text-signal sm:text-6xl">
                {profile.org}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/65">
                {profile.shortBio}
              </p>
            </div>
            <div className="flex flex-col gap-5 border-t border-bone/15 pt-5 sm:flex-row sm:items-end sm:justify-between">
              <span className="inline-flex items-center gap-2 font-mono-tag text-[10px] uppercase tracking-[0.12em] text-bone/60">
                <MapPin className="h-3.5 w-3.5 text-signal" /> {profile.location}
              </span>
              <div className="[&_a]:border-bone/20 [&_a]:text-bone [&_a:hover]:border-signal [&_a:hover]:text-signal">
                <SocialLinks tone="dark" size="sm" links={socials} />
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      <motion.dl
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.44 }}
        className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-foreground/15 bg-paper/75 sm:grid-cols-4"
      >
        <Meta label="Based in" value={profile.location} />
        <Meta label="Building at" value={profile.org} />
        <Meta label="Public repos" value={`${stats.publicRepos}`} />
        <Meta label="Years building" value={`${stats.yearsBuilding}+`} />
      </motion.dl>
    </section>
  );
}

function StatusBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-surface px-3 py-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em]">
      <span className="relative inline-flex h-2 w-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50" />
        <span className="relative h-2 w-2 rounded-full bg-accent" />
      </span>
      Open to collaboration
    </span>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-foreground/10 p-4 even:border-l sm:border-l sm:p-5 sm:first:border-l-0">
      <dt className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </dt>
      <dd className="mt-1.5 font-display text-base font-semibold tracking-[-0.035em] sm:text-lg">
        {value}
      </dd>
    </div>
  );
}
