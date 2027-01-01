import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { caseSchema, publicationError } from "./archive";
import { publicArchiveClient, hydrateCases, requireAdmin } from "./archive.server";
export const getPublicCases = createServerFn({ method: "GET" }).handler(async () => {
  const client = publicArchiveClient();
  const { data, error } = await client
    .from("cases")
    .select("*")
    .eq("status", "published")
    .order("number")
    .limit(105);
  if (error) throw new Error("Архив временно недоступен.");
  return hydrateCases(client, data ?? []);
});
export const getPublicCase = createServerFn({ method: "GET" })
  .inputValidator(z.object({ number: z.number().int().min(1).max(105) }))
  .handler(async ({ data }) => {
    const client = publicArchiveClient();
    const { data: record, error } = await client
      .from("cases")
      .select("*")
      .eq("number", data.number)
      .eq("status", "published")
      .maybeSingle();
    if (error) throw new Error("Не удалось открыть досье.");
    return record ? ((await hydrateCases(client, [record]))[0] ?? null) : null;
  });
export const getAdminCases = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase
      .from("cases")
      .select("*")
      .order("number")
      .limit(105);
    if (error) throw new Error("Не удалось загрузить архив.");
    return hydrateCases(context.supabase, data ?? []);
  });
export const saveCase = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(caseSchema)
  .handler(async ({ context, data }) => {
    await requireAdmin(context.supabase, context.userId);
    const issue = publicationError(data);
    if (issue) throw new Error(issue);
    const { error } = await context.supabase.from("cases").upsert(data);
    if (error)
      throw new Error(
        error.code === "23505"
          ? "Этот номер уже занят."
          : "Не удалось сохранить досье. Проверьте поля и принадлежность файлов.",
      );
    return { id: data.id };
  });
export const deleteCase = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("cases").delete().eq("id", data.id);
    if (error) throw new Error("Не удалось удалить досье.");
    const { data: files, error: listError } = await context.supabase.storage
      .from("case-media")
      .list(data.id);
    if (listError) return { cleanup: false };
    if (files?.length) {
      const { error } = await context.supabase.storage
        .from("case-media")
        .remove(files.map((f) => `${data.id}/${f.name}`));
      return { cleanup: !error };
    }
    return { cleanup: true };
  });
export const saveEvidence = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      id: z.string().uuid(),
      case_id: z.string().uuid(),
      path: z.string().max(500),
      caption: z.string().max(1000),
      position: z.number().int().min(0),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("case_evidence").upsert(data);
    if (error) throw new Error("Не удалось сохранить материал.");
    return true;
  });
export const deleteEvidence = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.supabase, context.userId);
    const { data: item, error } = await context.supabase
      .from("case_evidence")
      .select("*")
      .eq("id", data.id)
      .single();
    if (error) throw new Error("Материал не найден.");
    const { error: del } = await context.supabase.from("case_evidence").delete().eq("id", data.id);
    if (del) throw new Error("Не удалось удалить материал.");
    const { error: cleanup } = await context.supabase.storage
      .from("case-media")
      .remove([item.path]);
    return { cleanup: !cleanup };
  });
