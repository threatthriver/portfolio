import { motion, useReducedMotion } from "framer-motion";
import { SectionReveal } from "@/components/effects/section-reveal";
import { CURRENTLY_ICON_MAP, currently } from "@/data/profile";
import { cn } from "@/lib/utils";

const CARD_STYLES = [
  "bg-accent text-bone md:col-span-7",
  "bg-signal text-signal-foreground md:col-span-5",
  "bg-surface text-foreground md:col-span-5",
  "bg-foreground text-bone md:col-span-7",
] as const;

export function Currently() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-space pt-4">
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

      <div className="mt-10 grid gap-4 md:grid-cols-12 sm:mt-14">
        {currently.map((item, index) => {
          const Icon = CURRENTLY_ICON_MAP[item.icon];
          return (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className={cn(
                "group relative min-h-64 overflow-hidden rounded-[2rem] border border-foreground/10 p-6 sm:p-8",
                CARD_STYLES[index]
              )}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-current/20 bg-current/5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-current/20 px-3 py-1.5 font-mono-tag text-[9px] uppercase tracking-[0.14em] opacity-70">
                  Signal {item.index}
                </span>
              </div>
              <div className="mt-14 max-w-lg">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed opacity-70 sm:text-base">
                  {item.description}
                </p>
              </div>
              <span
                aria-hidden
                className="absolute -bottom-16 -right-10 font-serif-accent text-[10rem] italic leading-none opacity-[0.06]"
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
