import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpenText } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import { articlePreviews, SLM_RL_ARTICLE_PATH } from "@/data/articles";

const COVERS: Record<string, string> = {
  A01: "/articles/oxpid-1-1b/figure-4-post-sft-evaluation.png",
  A02: "/articles/oxpid-1-1b/figure-3-pretraining-loss-trajectory.png",
};

export function Article() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="pb-12 pt-16 sm:pb-20 sm:pt-24">
      <SectionReveal
        index="A02"
        label="Article archive"
        as="h1"
        size="page"
        title={
          <>
            The <span className="text-accent">journal</span>
          </>
        }
        description="Published research and working notes on AI systems, building products, and the lessons that only appear after shipping."
      />

      <ul className="mt-14 border-t border-foreground/20 sm:mt-20">
        {articlePreviews.map((article, index) => {
          const cover = COVERS[article.index];
          const body = (
            <span className="group grid grid-cols-12 items-start gap-5 border-b border-foreground/20 py-8 sm:py-10">
              <span className="col-span-12 font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-faint sm:col-span-2">
                {article.publishedAt ?? article.stage}
              </span>
              <span className="col-span-12 sm:col-span-7">
                <span className="block font-display text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[0.92] transition-colors group-hover:text-accent">
                  {article.title}
                </span>
                <span className="mt-4 block max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
                  {article.excerpt}
                </span>
                <span className="mt-5 block font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  {article.topics.join(" ▪ ")} ▪ {article.readTime ?? "In the edit queue"}
                </span>
              </span>
              <span className="col-span-12 sm:col-span-3">
                {cover ? (
                  <span className="block aspect-[4/3] overflow-hidden bg-white">
                    <img
                      src={cover}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </span>
                ) : (
                  <span className="grid aspect-[4/3] place-items-center border border-dashed border-foreground/20 font-mono-tag text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                    {article.stage}
                  </span>
                )}
              </span>
            </span>
          );

          return (
            <motion.li
              key={article.index}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: reduceMotion ? 0 : index * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              {article.to ? (
                <Link to={article.to} aria-label={`Read article: ${article.title}`}>
                  {body}
                </Link>
              ) : (
                body
              )}
            </motion.li>
          );
        })}
      </ul>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 flex flex-col gap-6 rounded-[2rem] bg-signal p-6 text-signal-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div className="flex max-w-2xl items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface border border-foreground/15 text-signal">
            <BookOpenText className="h-4 w-4" />
          </span>
          <div>
            <p className="font-mono-tag text-[9px] font-medium uppercase tracking-[0.14em] opacity-60">
              Now published
            </p>
            <p className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
              Teaching small models to reason, and every lesson behind it.
            </p>
          </div>
        </div>

        <Link
          to={SLM_RL_ARTICLE_PATH}
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-surface border border-foreground/15 px-6 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em] text-bone transition-transform hover:-translate-y-0.5"
        >
          Read the article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
}

