import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export function ContactCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="editorial-section">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl bg-signal px-6 py-14 text-signal-ink sm:px-10 sm:py-20 lg:px-14"
      >
        <span
          aria-hidden
          className="absolute right-0 top-0 h-full w-1.5 bg-accent"
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="section-index [&>span:first-child]:text-accent [&>span:last-child]:text-signal-ink/60">
              <span>04</span>
              <span>Let’s talk</span>
            </p>
            <h2 className="mt-6 font-display text-[clamp(4rem,14vw,11rem)] leading-[0.82] tracking-[-0.01em]">
              Let’s
              <span className="block text-accent">talk</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md font-grotesk text-base leading-relaxed text-signal-ink/70">
              I’m open to thoughtful work, open-source collaboration, and conversations about AI infrastructure.
            </p>
            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-stretch">
              <Link
                to="/contact"
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "justify-between")}
              >
                Start a conversation <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
