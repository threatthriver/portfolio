import { motion, useReducedMotion } from "framer-motion";
import { SectionReveal } from "@/components/effects/section-reveal";
import { CURRENTLY_ICON_MAP, currently } from "@/data/profile";

export function Currently() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="editorial-section">
      <SectionReveal
        index="02"
        label="Right now"
        title={
          <>
            Signals from my <span className="font-serif-accent font-normal italic text-accent">desk.</span>
          </>
        }
        description="A live snapshot of the products, systems, and open questions holding my attention."
      />

      <div className="editorial-grid mt-12 sm:mt-16">
        {currently.map((item, index) => {
          const Icon = CURRENTLY_ICON_MAP[item.icon];
          return (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group relative col-span-12 flex min-h-56 flex-col border-t border-foreground/12 pt-6 sm:col-span-6"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="grid h-11 w-11 place-items-center rounded-md border border-foreground/15 text-foreground transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono-tag text-[9px] uppercase tracking-[0.16em] text-ink-faint">
                  Signal {item.index}
                </span>
              </div>
              <div className="mt-10 max-w-lg">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
                  {item.description}
                </p>
              </div>
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-4 right-0 font-serif-accent text-[8rem] italic leading-none text-foreground/[0.04]"
              >
                {item.index}
              </span>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
