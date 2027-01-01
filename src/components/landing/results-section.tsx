import { useSuspenseQuery } from "@tanstack/react-query";
import { publicCasesOptions } from "@/lib/archive.queries";
import { ArchiveGallery } from "@/components/archive/archive-gallery";
export function ResultsSection() {
  const { data } = useSuspenseQuery(publicCasesOptions());
  return <ArchiveGallery cases={data} />;
}
