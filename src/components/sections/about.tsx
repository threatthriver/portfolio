import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Trophy, UserPlus, Users } from "lucide-react";
import { CountUp } from "@/components/effects/count-up";
import { SectionReveal } from "@/components/effects/section-reveal";
import { Badge } from "@/components/ui/badge";
import { achievements, profile, stats } from "@/data/profile";

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-space">
      <SectionReveal
        index="04"
        label="Profile"
        title={
          <>
            Builder first. <span className="font-serif-accent font-normal italic text-accent">Always curious.</span>
          </>
        }
        description="I care about the space between an ambitious idea and the version real people can actually use."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-12 sm:mt-14">
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55 }}
          className="surface-card rounded-[2rem] p-6 sm:p-9 lg:col-span-7"
        >
          <p className="font-display text-2xl font-medium leading-[1.18] tracking-[-0.045em] sm:text-4xl">
            {profile.bio}
          </p>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            I love working at the intersection of generative AI and product. Most of my time lately goes into SenderWire, my AI social media startup, and into the open-source ML tooling I tinker with on the side.
          </p>

          <div className="mt-10 border-t border-foreground/15 pt-6">
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.15em] text-ink-faint">
              Ask me about
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.askMeAbout.map((topic) => (
                <li key={topic}>
                  <Badge variant="outline" className="bg-paper/70 px-3 py-1.5">
                    {topic}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </motion.article>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="overflow-hidden rounded-[2rem] bg-foreground p-6 text-bone sm:p-8 lg:col-span-5"
        >
          <p className="font-mono-tag text-[10px] uppercase tracking-[0.16em] text-bone/65">
            Origin story
          </p>
          <p className="mt-6 font-serif-accent text-5xl italic leading-[0.95] text-signal sm:text-6xl">
            {profile.funFact}
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-2 border-t border-bone/15 pt-6">
            <Stat icon={<Users className="h-4 w-4" />} value={stats.followers} label="Followers" />
            <Stat icon={<UserPlus className="h-4 w-4" />} value={stats.following} label="Following" />
            <Stat icon={<FolderGit2 className="h-4 w-4" />} value={stats.publicRepos} label="Repos" />
          </dl>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="rounded-[2rem] border border-foreground/15 bg-paper/70 p-6 sm:p-8 lg:col-span-12"
        >
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-bone">
                <Trophy className="h-4 w-4" />
              </span>
              <h3 className="font-display text-xl font-semibold tracking-[-0.04em]">GitHub achievements</h3>
            </div>
            <span className="hidden font-mono-tag text-[9px] uppercase tracking-[0.14em] text-ink-faint sm:block">
              Proof of participation
            </span>
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {achievements.map((achievement) => (
              <li key={achievement.label}>
                <a
                  href={achievement.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${achievement.label} GitHub achievement (opens in a new tab)`}
                  className="group flex h-full items-start justify-between gap-4 rounded-2xl bg-surface p-5 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_hsl(var(--ink-deep)/0.08)]"
                >
                  <span>
                    <span className="font-display text-lg font-semibold tracking-[-0.035em]">{achievement.label}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">{achievement.description}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: ReactNode; value: number; label: string }) {
  return (
    <div>
      <div className="text-signal">{icon}</div>
      <dd className="mt-3 font-display text-3xl font-semibold tracking-[-0.06em] tabular-nums sm:text-4xl">
        <CountUp to={value} />
      </dd>
      <dt className="mt-1 font-mono-tag text-[8px] uppercase tracking-[0.12em] text-bone/65 sm:text-[9px]">
        {label}
      </dt>
    </div>
  );
}
