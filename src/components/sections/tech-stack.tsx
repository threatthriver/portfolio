import { motion, useReducedMotion } from "framer-motion";
import { SectionReveal } from "@/components/effects/section-reveal";
import { skills } from "@/data/profile";

const GROUPS: Array<{ label: string; items: readonly string[] }> = [
  { label: "Languages", items: skills.languages },
  { label: "Frameworks & web", items: skills.frameworks },
  { label: "AI / ML", items: skills.aiml },
  { label: "Cloud & infrastructure", items: skills.cloudInfra },
];

export function TechStack() {
  const reduceMotion = useReducedMotion();
  const totalTools = GROUPS.reduce((total, group) => total + group.items.length, 0);

  return (
    <section className="section-space">
      <SectionReveal
        index="05"
        label="Toolkit"
        title={
          <>
            Tools change. <span className="font-serif-accent font-normal italic text-accent">Craft compounds.</span>
          </>
        }
        description={`${totalTools} technologies across the product stack — selected for the problem, not the trend.`}
      />

      <div className="mt-10 overflow-hidden rounded-[2rem] border border-foreground/15 bg-surface/75 sm:mt-14">
        {GROUPS.map((group, groupIndex) => (
          <motion.article
            key={group.label}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: groupIndex * 0.04 }}
            className="group grid gap-5 border-b border-foreground/10 p-5 last:border-b-0 sm:p-7 md:grid-cols-12 md:items-start"
          >
            <div className="flex items-center justify-between gap-4 md:col-span-4">
              <div>
                <span className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-accent">
                  0{groupIndex + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
                  {group.label}
                </h3>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-paper font-mono-tag text-[10px] text-ink-soft md:hidden">
                {group.items.length}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="inline-flex rounded-full border border-foreground/12 bg-paper/70 px-3 py-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.08em] text-ink-soft transition-colors group-hover:border-accent/20 group-hover:bg-accent-tint/50 group-hover:text-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
