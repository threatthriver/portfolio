import { motion } from "framer-motion";
import { SectionReveal } from "@/components/effects/section-reveal";
import { skills } from "@/data/profile";

const GROUPS: Array<{ label: string; items: readonly string[] }> = [
  { label: "Languages", items: skills.languages },
  { label: "Frameworks & web", items: skills.frameworks },
  { label: "AI / ML", items: skills.aiml },
  { label: "Cloud & infrastructure", items: skills.cloudInfra },
];

export function TechStack() {
  return (
    <section className="py-16">
      <SectionReveal
        index="04"
        label="Stack"
        title="Tools I reach for"
        description="The languages, frameworks, and infrastructure I use day-to-day."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {GROUPS.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: gi * 0.05 }}
            className="border-t-[1.5px] border-foreground pt-4"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold tracking-tight">
                {group.label}
              </h3>
              <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {String(gi + 1).padStart(2, "0")} / {String(GROUPS.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {group.items.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: i * 0.02 }}
                >
                  <span className="chip inline-block border-[1.5px] border-foreground/40 px-2 py-1 font-mono-tag text-[10px] uppercase tracking-widest text-foreground hover:border-foreground hover:bg-foreground hover:text-background">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
