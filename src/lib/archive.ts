import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
export const ARCHIVE_CAPACITY = 105;
export const statuses = {
  draft: "Черновик",
  review: "На проверке",
  confirmed: "Подтверждён",
  published: "Опубликован",
  hidden: "Скрыт",
} as const;
export type CaseRecord = Database["public"]["Tables"]["cases"]["Row"];
export type Evidence = Database["public"]["Tables"]["case_evidence"]["Row"] & { url: string };
export type Dossier = CaseRecord & { photo_url: string; evidence: Evidence[] };
export const caseSchema = z.object({
  id: z.string().uuid(),
  number: z.number().int().min(1).max(105),
  name: z.string().max(120),
  title: z.string().max(250),
  category: z.string().max(100),
  period: z.string().max(100),
  start_situation: z.string().max(20000),
  actions: z.string().max(20000),
  strategy: z.string().max(20000),
  difficulties: z.string().max(20000),
  result: z.string().max(20000),
  result_type: z.string().max(150),
  story: z.string().max(50000),
  photo_path: z.string().max(500),
  status: z.enum(["draft", "review", "confirmed", "published", "hidden"]),
  verified: z.boolean(),
  consent: z.boolean(),
  privacy_reviewed: z.boolean(),
  featured: z.boolean(),
});
export function publicationError(c: z.infer<typeof caseSchema>) {
  if (c.status !== "published") return null;
  if (!c.consent || !c.privacy_reviewed)
    return "Подтвердите согласие участника и проверку конфиденциальных данных.";
  if (
    !c.name.trim() ||
    !c.title.trim() ||
    !c.result.trim() ||
    !c.story.trim() ||
    !c.result_type.trim() ||
    !c.photo_path
  )
    return "Для публикации заполните имя, заголовок, результат, тип результата, историю и фотографию.";
  return null;
}
export function archiveProgress(count: number) {
  return Math.max(0, Math.min(100, (count / ARCHIVE_CAPACITY) * 100));
}
export function archiveNumber(n: number) {
  return String(n).padStart(3, "0");
}
