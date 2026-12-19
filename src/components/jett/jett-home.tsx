import { Link } from "@tanstack/react-router";
import { articlePreviews } from "@/data/articles";
import { profile, socials } from "@/data/profile";
import { highlightedProjects } from "@/data/projects";

export function JettHero() {
  return (
    <section>
      <h1 className="mb-5 text-[16px] font-medium leading-[1.5] text-[#21201c] sm:mb-6">
        Today
      </h1>
      <p className="text-[16px] leading-[1.65] text-[#63635e]">
        Currently building{" "}
        <span className="text-[#21201c]">{profile.org}</span> out of{" "}
        {profile.location}. I train small language models on tight budgets, write
        reinforcement learning code for reasoning, and turn the results into web
        products people use every day.
      </p>
    </section>
  );
}

export function JettIntro() {
  return null;
}

export function JettWork() {
  return (
    <section className="mt-16 -mb-3 sm:mt-32">
      <div className="mb-5 flex items-baseline justify-between gap-4 sm:mb-4">
        <h2 className="text-[16px] font-medium leading-[1.5] text-[#21201c]">
          Projects
        </h2>
        <Link to="/projects" className="prose-link text-[15px] text-[#63635e]">
          All projects
        </Link>
      </div>

      <div className="flex flex-col gap-5 sm:gap-1">
        {highlightedProjects.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="list-row flex flex-col no-underline"
          >
            <span className="text-[16px] font-normal leading-[1.5] text-[#21201c]">
              {project.name}
            </span>
            <span className="text-[16px] font-normal leading-[1.5] text-[#63635e]">
              {project.description}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function JettMarquee(_props: { text: string }) {
  return null;
}

export function JettClients() {
  return null;
}

export function JettJournal() {
  return (
    <section className="mt-16 -mb-3 sm:mt-32">
      <div className="mb-5 flex items-baseline justify-between gap-4 sm:mb-4">
        <h2 className="text-[16px] font-medium leading-[1.5] text-[#21201c]">
          Writing
        </h2>
        <Link to="/articles" className="prose-link text-[15px] text-[#63635e]">
          All writing
        </Link>
      </div>

      <div className="flex flex-col gap-5 sm:gap-1">
        {articlePreviews.map((article) => {
          const content = (
            <>
              <span className="text-[16px] font-normal leading-[1.5] text-[#21201c]">
                {article.title}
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

export function JettTalk() {
  const twitter = socials.find((s) => s.label === "Twitter");
  const github = socials.find((s) => s.label === "GitHub");
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  return (
    <section className="mt-16 sm:mt-32">
      <h2 className="mb-6 text-[16px] font-medium leading-[1.5] text-[#21201c]">
        More
      </h2>
      <p className="text-[16px] leading-[1.65] text-[#63635e]">
        You can see more of my work on{" "}
        {twitter && (
          <a href={twitter.href} target="_blank" rel="noreferrer" className="prose-link">
            Twitter
          </a>
        )}
        , my code on{" "}
        {github && (
          <a href={github.href} target="_blank" rel="noreferrer" className="prose-link">
            GitHub
          </a>
        )}
        , or connect on{" "}
        {linkedin && (
          <a href={linkedin.href} target="_blank" rel="noreferrer" className="prose-link">
            LinkedIn
          </a>
        )}
        .
      </p>
    </section>
  );
}
