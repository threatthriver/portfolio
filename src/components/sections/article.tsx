import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpenText, CircleCheck, PenLine } from "lucide-react";
import { SectionReveal } from "@/components/effects/section-reveal";
import {
  articlePreviews,
  SLM_RL_ARTICLE_PATH,
  type ArticlePreview,
} from "@/data/articles";
import { cn } from "@/lib/utils";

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
            Ideas worth <span className="font-serif-accent font-normal italic text-accent">writing down.</span>
          </>
        }
        description="Published research and working notes on AI systems, building products, and the lessons that only appear after shipping."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12 sm:mt-14">
        {articlePreviews.map((article, index) => {
          const featured = index === 0;
          const published = article.stage === "Published";

          return (
            <motion.article
              key={article.index}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: reduceMotion ? 0 : index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "lift-card group relative min-h-[24rem] overflow-hidden rounded-[2rem] border",
                featured
                  ? "border-foreground bg-foreground text-bone md:col-span-2 lg:col-span-6"
                  : "border-foreground/15 bg-surface/80 text-foreground backdrop-blur-sm lg:col-span-3"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -bottom-7 -right-2 font-display text-[8.5rem] font-semibold leading-none tracking-[-0.1em] transition-transform duration-500 group-hover:-translate-y-2",
                  featured ? "text-bone/[0.055]" : "text-foreground/[0.045]"
                )}
              >
                {article.index}
              </span>

              {article.to ? (
                <Link
                  to={article.to}
                  aria-label={`Read article: ${article.title}`}
                  className="relative flex min-h-[24rem] w-full flex-col rounded-[2rem] p-6 sm:p-8"
                >
                  <ArticleCardContent article={article} featured={featured} published={published} />
                </Link>
              ) : (
                <div className="relative flex min-h-[24rem] w-full flex-col p-6 sm:p-8">
                  <ArticleCardContent article={article} featured={featured} published={published} />
                </div>
              )}
            </motion.article>
          );
        })}
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 flex flex-col gap-6 rounded-[2rem] bg-signal p-6 text-signal-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div className="flex max-w-2xl items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-foreground text-signal">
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
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-6 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em] text-bone transition-transform hover:-translate-y-0.5"
        >
          Read the article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
}

function ArticleCardContent({
  article,
  featured,
  published,
}: {
  article: ArticlePreview;
  featured: boolean;
  published: boolean;
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono-tag text-[9px] font-medium uppercase tracking-[0.13em]",
            published && featured
              ? "border-signal bg-signal text-signal-foreground"
              : featured
                ? "border-bone/20 bg-bone/10 text-bone/75"
                : "border-foreground/10 bg-paper text-ink-soft"
          )}
        >
          {published ? <CircleCheck className="h-3 w-3" /> : <PenLine className="h-3 w-3" />}
          {article.stage}
        </span>
        <span
          className={cn(
            "font-mono-tag text-[10px] tracking-[0.12em]",
            featured ? "text-signal" : "text-ink-faint"
          )}
        >
          {article.index}
        </span>
      </div>

      <div className="mt-auto pt-14">
        <h2
          className={cn(
            "font-display font-semibold leading-[1.02] tracking-[-0.055em] transition-colors",
            featured ? "max-w-xl text-3xl group-hover:text-signal sm:text-5xl" : "text-2xl sm:text-3xl"
          )}
        >
          {article.title}
        </h2>
        <p
          className={cn(
            "mt-5 text-sm leading-relaxed",
            featured ? "max-w-xl text-bone/65 sm:text-base" : "text-ink-soft"
          )}
        >
          {article.excerpt}
        </p>

        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Article topics">
          {article.topics.map((topic) => (
            <li
              key={topic}
              className={cn(
                "rounded-full border px-3 py-1 font-mono-tag text-[8px] uppercase tracking-[0.12em]",
                featured ? "border-bone/15 text-bone/55" : "border-foreground/10 text-ink-faint"
              )}
            >
              {topic}
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "mt-7 flex items-center justify-between gap-4 border-t pt-5 font-mono-tag text-[9px] font-medium uppercase tracking-[0.12em]",
            featured ? "border-bone/15 text-bone/70" : "border-foreground/10 text-ink-soft"
          )}
        >
          {published ? (
            <>
              <span>{article.readTime}</span>
              <span className="inline-flex items-center gap-2">
                Read full article
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </>
          ) : (
            <span>In the edit queue</span>
          )}
        </div>
      </div>
    </>
  );
}
