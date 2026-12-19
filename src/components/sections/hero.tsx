import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, MapPin } from "lucide-react";
import { Magnetic } from "@/components/effects/magnetic";
import { SocialLinks } from "@/components/sections/social-links";
import { buttonVariants } from "@/components/ui/button-variants";
import { profile, socials, stats } from "@/data/profile";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="editorial-section pt-8 sm:pt-12">
      {/* Studio / status strip */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 border-b border-foreground/15 pb-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="section-index">
          <span>00</span>
          <span>{profile.name} · {profile.indexLabel}</span>
        </p>
        <StatusBadge />
      </motion.div>

      {/* Masthead — oversized studio name, JETT style */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="py-8 sm:py-12"
      >
        <h1 className="font-display text-[clamp(4rem,19vw,17rem)] leading-[0.8] tracking-[-0.01em]">
          Aniket
          <span className="block text-accent">Kumar</span>
        </h1>
        <p className="mt-6 max-w-2xl font-grotesk text-xl font-medium leading-[1.15] text-ink-soft sm:text-2xl">
          Engineer, founder and model-builder shipping{" "}
          <span className="font-serif-accent italic text-foreground">
            real intelligence
          </span>{" "}
          for the real world.
        </p>
      </motion.div>

      {/* Asymmetric lead + spec table */}
      <div className="editorial-grid border-t border-foreground/15 pt-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 lg:col-span-7"
        >
          <p className="section-index mb-6 [&>span:first-child]:text-accent">
            <span>[ Intro ]</span>
          </p>
          <p className="max-w-2xl font-grotesk text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-[1.9rem]">
            {profile.tagline}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            {profile.bio}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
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

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 lg:col-span-5 lg:border-l lg:border-foreground/15 lg:pl-8"
        >
          <p className="section-index">
            <span>CS</span>
            <span>Current signal</span>
          </p>
          <p className="mt-5 font-serif-accent text-4xl italic leading-none text-foreground sm:text-5xl">
            {profile.org}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            {profile.shortBio}
          </p>

          <dl className="mt-7 border-t border-foreground/12">
            <SpecRow label="Based in" value={profile.location} />
            <SpecRow label="Building at" value={profile.org} />
            <SpecRow label="Public repos" value={`${stats.publicRepos}`} />
            <SpecRow label="Years building" value={`${stats.yearsBuilding}+`} />
          </dl>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono-tag text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              <MapPin className="h-3.5 w-3.5 text-accent" /> {profile.location}
            </span>
            <SocialLinks size="sm" links={socials} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatusBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-md border border-foreground/15 px-3 py-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em]">
      <span className="relative inline-flex h-2 w-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50" />
        <span className="relative h-2 w-2 rounded-full bg-accent" />
      </span>
      Open to collaboration
    </span>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-foreground/12 py-3">
      <dt className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </dt>
      <dd className="font-display text-base font-semibold tracking-[-0.035em]">
        {value}
      </dd>
    </div>
  );
}
