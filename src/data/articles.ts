export const OXPID_ARTICLE_PATH =
  "/articles/training-a-1-1b-language-model-for-330" as const;

interface ArticlePreviewBase {
  index: string;
  title: string;
  excerpt: string;
  topics: readonly string[];
}

interface PublishedArticlePreview extends ArticlePreviewBase {
  stage: "Published";
  to: typeof OXPID_ARTICLE_PATH;
  publishedAt: string;
  readTime: string;
}

interface DraftArticlePreview extends ArticlePreviewBase {
  stage: "Drafting" | "Research notes" | "Outline";
  to?: never;
  publishedAt?: never;
  readTime?: never;
}

export type ArticlePreview = PublishedArticlePreview | DraftArticlePreview;

export const articlePreviews: readonly ArticlePreview[] = [
  {
    index: "A01",
    stage: "Published",
    to: OXPID_ARTICLE_PATH,
    publishedAt: "2026-09-08",
    readTime: "7 min read",
    title: "I trained a 1.1 billion parameter language model for $330",
    excerpt:
      "A fixed-budget study of model selection, memory engineering, pretraining, evaluation, negative results, and the real cost of training from scratch.",
    topics: ["Language models", "Training systems", "Research"],
  },
  {
    index: "A02",
    stage: "Research notes",
    title: "The operator loop beyond another model call",
    excerpt:
      "Exploring what useful multi-agent systems need around the model: context, tools, permissions, recovery, and a human who can stay in control.",
    topics: ["Agents", "MCP"],
  },
  {
    index: "A03",
    stage: "Outline",
    title: "Shipping before certainty",
    excerpt:
      "Lessons from building a startup at eighteen—choosing constraints, learning from users, and turning unfinished ideas into useful software.",
    topics: ["Startups", "Building"],
  },
];
