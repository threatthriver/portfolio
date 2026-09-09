import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function ContactCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="pb-8 pt-16 sm:pb-12 sm:pt-24">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[2.25rem] bg-accent px-6 py-10 text-bone sm:px-10 sm:py-14 lg:px-14 lg:py-16"
      >
        <span aria-hidden className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-signal" />
        <span aria-hidden className="absolute -bottom-28 right-28 h-64 w-64 rounded-full border-[42px] border-bone/10" />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.16em] text-bone/65">
              06 · Open channel
            </p>
            <h2 className="text-balance mt-6 font-display text-[clamp(3.25rem,8vw,7.5rem)] font-semibold leading-[0.84] tracking-[-0.075em]">
              Have a hard problem worth
              <span className="font-serif-accent font-normal italic text-signal"> shipping?</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-bone/75">
              I’m open to thoughtful work, open-source collaboration, and conversations about AI infrastructure.
            </p>
            <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-stretch">
              <Link
                to="/contact"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "justify-between")}
              >
                Start a conversation <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-w-0 items-center gap-2 rounded-full border border-bone/25 px-5 py-3.5 font-mono-tag text-[10px] uppercase tracking-[0.1em] text-bone transition-colors hover:border-bone hover:bg-bone hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="truncate">{profile.email}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
