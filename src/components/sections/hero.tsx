import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";
import { profile, socials, stats } from "@/data/profile";
import { SocialLinks } from "@/components/sections/social-links";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrambleText } from "@/components/effects/scramble-text";
import { Magnetic } from "@/components/effects/magnetic";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const metaY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="py-10 sm:py-14 md:py-20">
      <div className="grid grid-cols-12 gap-4 sm:gap-6">
        <motion.div
          style={{ y: metaY }}
          className="col-span-12 flex items-center justify-between border-b-[1.5px] border-foreground pb-3"
        >
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            {profile.indexLabel}
          </span>
          <StatusBadge />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="col-span-12 flex items-baseline justify-between md:col-span-2"
        >
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            § 01
          </span>
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft md:hidden">
            / Hero
          </span>
        </motion.div>

        <motion.div
          style={{ y: titleY, opacity }}
          className="col-span-12 md:col-span-10"
        >
          <h1 className="font-display text-[clamp(2.75rem,11vw,8rem)] font-black leading-[0.92] tracking-tight sm:text-[clamp(3rem,9vw,8rem)]">
            <ScrambleText
              text="Aniket"
              speed={28}
              delay={120}
              className="inline-block"
            />
            <span className="ml-[0.1em] inline-block italic font-light">
              <ScrambleText
                text="Kumar"
                speed={28}
                delay={420}
                className="inline-block"
              />
            </span>
            <span className="ml-0.5 inline-block animate-pulse text-accent">
              .
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="col-span-12 hidden md:col-span-2 md:block"
        >
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
            Profile
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="col-span-12 max-w-2xl md:col-span-10"
        >
          <p className="font-display text-xl leading-snug text-foreground sm:text-2xl">
            {profile.tagline}
          </p>
          <p className="mt-3 text-base text-ink-soft sm:text-lg">{profile.bio}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="col-span-12 grid grid-cols-2 gap-x-4 gap-y-5 border-y-[1.5px] border-foreground py-6 sm:gap-x-6 md:col-span-10 md:col-start-3 md:grid-cols-4"
        >
          <Meta label="Based in" value={profile.location} />
          <Meta label="Building at" value={profile.org} />
          <Meta label="Handle" value={`@${profile.handle}`} />
          <Meta label="Years building" value={`${stats.yearsBuilding}+`} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="col-span-12 flex flex-col gap-4 md:col-span-10 md:col-start-3 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            <Magnetic>
              <Link
                to="/projects"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                View work <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "ink-btn ink-btn-outline"
                )}
              >
                <span className="relative z-10 inline-flex items-center">
                  Get in touch
                </span>
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "ghost", size: "lg" })}
              >
                <Github className="h-4 w-4" /> GitHub ↗
              </a>
            </Magnetic>
          </div>
          <SocialLinks size="sm" links={socials} />
        </motion.div>
      </div>
    </section>
  );
}

function StatusBadge() {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="inline-flex items-center gap-1.5 border-[1.5px] border-foreground bg-background px-2 py-1 font-mono-tag text-[9px] uppercase tracking-[0.2em] text-foreground"
    >
      <span className="relative inline-flex h-1.5 w-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" />
        <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      Open
    </motion.span>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
        {label}
      </p>
      <p className="mt-1 font-display text-base font-medium">{value}</p>
    </div>
  );
}
