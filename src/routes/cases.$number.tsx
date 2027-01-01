import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { publicCaseOptions } from "@/lib/archive.queries";
import { DossierPage } from "@/components/archive/dossier-page";
import { ArchiveNotFound, ArchiveError } from "@/components/archive/route-states";
export const Route = createFileRoute("/cases/$number")({
  loader: async ({ params, context }) => {
    if (!/^\d{3}$/.test(params.number) || Number(params.number) < 1 || Number(params.number) > 105)
      throw notFound();
    const c = await context.queryClient.ensureQueryData(publicCaseOptions(Number(params.number)));
    if (!c) throw notFound();
    return { name: c.name, title: c.title, image: c.photo_url };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.name} — досье | ВЕРШИНА` : "Досье — ВЕРШИНА" },
      { name: "description", content: loaderData?.title ?? "Архив историй учеников ВЕРШИНА" },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.name} — ВЕРШИНА` : "Досье — ВЕРШИНА",
      },
      { property: "og:description", content: loaderData?.title ?? "Архив доказательств" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData?.image
        ? [
            { property: "og:image", content: loaderData.image },
            { name: "twitter:image", content: loaderData.image },
          ]
        : []),
    ],
  }),
  component: CasePage,
  errorComponent: ArchiveError,
  notFoundComponent: ArchiveNotFound,
});
function CasePage() {
  const { number } = Route.useParams();
  const { data } = useSuspenseQuery(publicCaseOptions(Number(number)));
  return data ? <DossierPage dossier={data} /> : <ArchiveNotFound />;
}
