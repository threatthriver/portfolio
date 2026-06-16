import { motion } from "framer-motion";
import { Trophy, Users, UserPlus, FolderGit2 } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import { CountUp } from "@/components/effects/count-up";
import { Badge } from "@/components/ui/badge";
import { profile, achievements, stats } from "@/data/profile";

export function About() {
  return (
    <section className="py-16">
      <SectionReveal
        index="03"
        label="Profile"
        title="About"
        description="Builder first — I care about shipping things that actually work for real people."
      />

      <div className="mt-10 grid grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="col-span-12 md:col-span-7"
        >
          <p className="font-display text-xl leading-snug md:text-2xl">
            {profile.bio}
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            I love working at the intersection of generative AI and product.
            Most of my time lately goes into SenderWire, my AI social media
            startup, and into the open-source ML tooling I tinker with on the
            side.
          </p>

          <div className="mt-8 border-t-[1.5px] border-foreground pt-6">
            <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Ask me about
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.askMeAbout.map((topic) => (
                <li key={topic}>
                  <Badge variant="outline">{topic}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="col-span-12 space-y-6 md:col-span-5"
        >
          <div className="border-[1.5px] border-foreground p-5">
            <div className="flex items-center justify-between border-b-[1.5px] border-foreground pb-3">
              <h3 className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.25em]">
                Achievements
              </h3>
              <Trophy className="h-4 w-4" />
            </div>
            <ul className="mt-4 space-y-3">
              {achievements.map((a, i) => (
                <motion.li
                  key={a.label}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 + i * 0.08 }}
                >
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block"
                  >
                    <p className="font-display text-base font-bold group-hover:underline">
                      {a.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {a.description}
                    </p>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="border-[1.5px] border-foreground p-5">
            <div className="flex items-center justify-between border-b-[1.5px] border-foreground pb-3">
              <h3 className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.25em]">
                GitHub / Stats
              </h3>
              <FolderGit2 className="h-4 w-4" />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
              <Stat
                icon={<Users className="h-4 w-4" />}
                value={stats.followers}
                label="Followers"
              />
              <Stat
                icon={<UserPlus className="h-4 w-4" />}
                value={stats.following}
                label="Following"
              />
              <Stat
                icon={<FolderGit2 className="h-4 w-4" />}
                value={stats.publicRepos}
                label="Repos"
              />
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <div className="border-[1.5px] border-foreground/40 p-3">
      <div className="mx-auto inline-flex h-7 w-7 items-center justify-center">
        {icon}
      </div>
      <p className="mt-2 font-display text-2xl font-bold tabular-nums">
        <CountUp to={value} />
      </p>
      <p className="font-mono-tag text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
