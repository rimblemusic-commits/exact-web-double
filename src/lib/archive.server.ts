import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { CaseRecord, Dossier } from "./archive";
export function publicArchiveClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}
export async function requireAdmin(client: SupabaseClient<Database>, userId: string) {
  const { data, error } = await client.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Доступ разрешён только администратору.");
}
export async function hydrateCases(
  client: SupabaseClient<Database>,
  records: CaseRecord[],
): Promise<Dossier[]> {
  if (!records.length) return [];
  const { data: materials, error } = await client
    .from("case_evidence")
    .select("*")
    .in(
      "case_id",
      records.map((c) => c.id),
    )
    .order("position")
    .order("id");
  if (error) throw new Error("Не удалось загрузить доказательства.");
  const paths = [
    ...new Set(
      [...records.map((c) => c.photo_path), ...(materials ?? []).map((e) => e.path)].filter(
        Boolean,
      ),
    ),
  ];
  const urls: Record<string, string> = {};
  if (paths.length) {
    const { data, error } = await client.storage.from("case-media").createSignedUrls(paths, 300);
    if (error) throw new Error("Не удалось загрузить материалы.");
    for (const item of data ?? [])
      if (item.path && item.signedUrl)
        urls[item.path] = item.signedUrl.replace(
          process.env["SUPABASE_URL"]!,
          import.meta.env["VITE_SUPABASE_URL"],
        );
  }
  return records.map((c) => ({
    ...c,
    photo_url: urls[c.photo_path] ?? "",
    evidence: (materials ?? [])
      .filter((e) => e.case_id === c.id)
      .map((e) => ({ ...e, url: urls[e.path] ?? "" })),
  }));
}
