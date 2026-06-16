import { motion } from "framer-motion";
import { SectionReveal } from "@/components/effects/section-reveal";
import { currently, CURRENTLY_ICON_MAP } from "@/data/profile";

export function Currently() {
  return (
    <section className="py-12 sm:py-16">
      <SectionReveal
        index="02"
        label="Now"
        title="What I'm doing"
        description="A snapshot of where my attention is going right now."
      />

      <div className="mt-8 grid grid-cols-1 gap-px bg-foreground sm:mt-10 md:grid-cols-2">
        {currently.map((item, i) => {
          const Icon = CURRENTLY_ICON_MAP[item.icon];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group bg-background p-5 transition-colors duration-300 hover:bg-ink-deep hover:text-bone sm:p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center border-[1.5px] border-current transition-all group-hover:rotate-45">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] opacity-60">
                  / {item.index}
                </span>
              </div>
              <p className="mt-4 text-sm opacity-80">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
