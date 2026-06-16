import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";
import { profile, socials } from "@/data/profile";
import { SocialLinks } from "@/components/sections/social-links";
import { buttonVariants } from "@/components/ui/button";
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
    <section ref={ref} className="py-12 md:py-20">
      <div className="grid grid-cols-12 gap-6">
        <motion.div
          style={{ y: metaY }}
          className="col-span-12 flex items-baseline justify-between border-b-[1.5px] border-foreground pb-3"
        >
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {profile.indexLabel}
          </span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.2 }}
            className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
          >
            {new Date().getFullYear()} — present
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="col-span-12 md:col-span-2"
        >
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            § 01
          </span>
        </motion.div>

        <motion.div
          style={{ y: titleY, opacity }}
          className="col-span-12 md:col-span-10"
        >
          <h1 className="font-display text-[clamp(3rem,9vw,8rem)] font-black leading-[0.95] tracking-tight">
            <ScrambleText
              text={profile.name}
              speed={32}
              delay={120}
              className="inline-block"
            />
            <span className="inline-block animate-pulse">.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="col-span-12 md:col-span-2"
        >
          <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Profile
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="col-span-12 max-w-2xl text-lg text-muted-foreground md:col-span-10 md:text-xl"
        >
          {profile.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-4 border-y-[1.5px] border-foreground py-6 md:col-span-10 md:col-start-3 md:grid-cols-4"
        >
          <Meta label="Based in" value={profile.location} />
          <Meta label="Building at" value={profile.org} />
          <Meta label="Handle" value={`@${profile.handle}`} />
          <Meta label="Fun fact" value={profile.funFact} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="col-span-12 flex flex-col gap-4 md:col-span-10 md:col-start-3 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap gap-3">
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
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Get in touch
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

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-display text-base font-medium">{value}</p>
    </div>
  );
}
