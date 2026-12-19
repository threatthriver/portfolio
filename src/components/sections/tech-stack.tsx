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
    <section className="editorial-section">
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

      <div className="mt-12 border-t border-foreground/12 sm:mt-16">
        {GROUPS.map((group, groupIndex) => (
          <motion.article
            key={group.label}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: groupIndex * 0.04 }}
            className="editorial-grid border-b border-foreground/12 py-7"
          >
            <div className="col-span-12 flex items-center justify-between gap-4 md:col-span-4">
              <div>
                <span className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-accent">
                  0{groupIndex + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
                  {group.label}
                </h3>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-md border border-foreground/12 font-mono-tag text-[10px] text-ink-faint md:hidden">
                {group.items.length}
              </span>
            </div>
            <ul className="col-span-12 flex flex-wrap gap-2 md:col-span-8">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="inline-flex rounded-md border border-foreground/12 px-3 py-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-accent/40 hover:text-foreground">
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
