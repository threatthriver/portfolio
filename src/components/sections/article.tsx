import { Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/sections/section-heading";
import { articlePreviews } from "@/data/articles";

export function Article() {
  return (
    <section>
      <SectionHeading
        as="h1"
        title="Writing"
        description="Published research and working notes on training small language models, reinforcement learning, and software engineering."
      />

      <div className="flex flex-col gap-5 sm:gap-1">
        {articlePreviews.map((article) => {
          const content = (
            <>
              <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="text-[16px] font-normal leading-[1.5] text-[#21201c]">
                  {article.title}
                </span>
                <span className="shrink-0 text-[13px] text-[#8d8d86] sm:text-[14px]">
                  {article.publishedAt ?? article.stage}
                </span>
              </span>
              <span className="text-[16px] font-normal leading-[1.5] text-[#63635e]">
                {article.excerpt}
              </span>
            </>
          );

          return article.to ? (
            <Link
              key={article.index}
              to={article.to}
              className="list-row flex flex-col no-underline"
            >
              {content}
            </Link>
          ) : (
            <div key={article.index} className="list-row flex flex-col">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
