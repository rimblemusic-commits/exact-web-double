import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/landing/landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ВЕРШИНА — арбитраж на РКО | ZARGAROV" },
      {
        name: "description",
        content: "Образовательная система ВЕРШИНА от ZARGAROV: арбитраж на РКО, знания, инструменты, сообщество и наставничество.",
      },
      { property: "og:title", content: "ВЕРШИНА — арбитраж на РКО | ZARGAROV" },
      {
        property: "og:description",
        content: "Познакомься с системой арбитража на РКО и выбери свой формат движения к вершине.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ВЕРШИНА — арбитраж на РКО | ZARGAROV" },
      { name: "twitter:description", content: "Образовательная система ВЕРШИНА от ZARGAROV." },
    ],
  }),
  component: Landing,
});
