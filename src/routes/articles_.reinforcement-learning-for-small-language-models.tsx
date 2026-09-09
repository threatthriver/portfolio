import { createFileRoute } from "@tanstack/react-router";
import { SlmRlArticle } from "@/components/articles/slm-rl-article";

export const Route = createFileRoute(
  "/articles_/reinforcement-learning-for-small-language-models"
)({
  component: SlmRlArticle,
});
