import { createFileRoute } from "@tanstack/react-router";
import { Article } from "@/components/sections/article";

export const Route = createFileRoute("/articles")({
  component: Article,
});
