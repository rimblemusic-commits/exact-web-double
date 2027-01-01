import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, useMutation, useQueryClient, queryOptions } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getAdminCases, saveCase, deleteCase } from "@/lib/archive.functions";
import { archiveNumber, statuses, type Dossier } from "@/lib/archive";
import { CaseEditor } from "@/components/archive/case-editor";
import { ArchiveNotFound, ArchiveError } from "@/components/archive/route-states";
const adminOptions = () =>
  queryOptions({
    queryKey: ["archive", "admin"],
    queryFn: () => getAdminCases(),
    staleTime: 0,
    refetchInterval: 180000,
  });
export const Route = createFileRoute("/_authenticated/admin")({
  validateSearch: (s: Record<string, unknown>): { q?: string; status?: string } => ({
    ...(typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {}),
    ...(typeof s["status"] === "string" && s["status"] ? { status: s["status"] } : {}),
  }),
  beforeLoad: async ({ context }) => {
    const { data, error } = await supabase.rpc("has_role", {
      _user_id: context.user.id,
      _role: "admin",
    });
    return { isAdmin: !error && data === true };
  },
  loader: ({ context }) => {
    if (context.isAdmin) return context.queryClient.ensureQueryData(adminOptions());
  },
  head: () => ({
    meta: [
      { title: "Управление архивом — ВЕРШИНА" },
      { name: "description", content: "Закрытая редакция архива доказательств" },
      { property: "og:title", content: "Редакция архива — ВЕРШИНА" },
      { property: "og:description", content: "Управление досье" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
  errorComponent: ArchiveError,
  notFoundComponent: ArchiveNotFound,
});
function AdminPage() {
  const { isAdmin } = Route.useRouteContext();
  const navigate = Route.useNavigate();
  const qc = useQueryClient();
  async function logout() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }
  return isAdmin ? (
    <AdminArchive logout={logout} />
  ) : (
    <div className="mx-auto max-w-lg px-6 py-24">
      <h1 className="font-display text-3xl">Доступ не назначен</h1>
      <p className="mt-6 text-sm leading-7 text-muted-foreground">
        Ваш аккаунт не имеет права управлять архивом. Администратором назначается только
        подтверждённый аккаунт владельца.
      </p>
      <button onClick={logout} className="metal-cta mt-8 px-6 py-3">
        Выйти
      </button>
    </div>
  );
}
function AdminArchive({ logout }: { logout: () => Promise<void> }) {
  const { data: cases } = useSuspenseQuery(adminOptions());
  const { q = "", status = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [selected, setSelected] = useState<Dossier | null>(null);
  const [message, setMessage] = useState("");
  const qc = useQueryClient();
  const save = useServerFn(saveCase);
  const remove = useServerFn(deleteCase);
  const refresh = () => qc.invalidateQueries({ queryKey: ["archive"] });
  const create = useMutation({
    mutationFn: save,
    onSuccess: refresh,
    onError: (e) => setMessage(e.message),
  });
  const deletion = useMutation({
    mutationFn: remove,
    onSuccess: refresh,
    onError: (e) => setMessage(e.message),
  });
  async function newCase() {
    const number = Array.from({ length: 105 }, (_, i) => i + 1).find(
      (n) => !cases.some((c) => c.number === n),
    );
    if (!number) {
      setMessage("Все 105 номеров заняты.");
      return;
    }
    const c: Dossier = {
      id: crypto.randomUUID(),
      number,
      name: "",
      title: "",
      category: "",
      period: "",
      start_situation: "",
      actions: "",
      strategy: "",
      difficulties: "",
      result: "",
      result_type: "",
      story: "",
      photo_path: "",
      status: "draft",
      verified: false,
      consent: false,
      privacy_reviewed: false,
      featured: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      photo_url: "",
      evidence: [],
    };
    try {
      await create.mutateAsync({ data: { ...c, status: "draft" } });
      setSelected(c);
      setMessage("");
    } catch {}
  }
  if (selected)
    return <CaseEditor key={selected.id} record={selected} onClose={() => setSelected(null)} />;
  const filtered = cases.filter(
    (c) =>
      (!status || c.status === status) &&
      `${archiveNumber(c.number)} ${c.name} ${c.title} ${c.category}`
        .toLocaleLowerCase("ru")
        .includes(q.toLocaleLowerCase("ru")),
  );
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10">
      <div className="flex flex-wrap justify-between gap-5 border-b border-line-strong pb-7">
        <Link to="/" className="text-xs uppercase tracking-[0.2em] text-chrome-mid">
          ВЕРШИНА / РЕДАКЦИЯ
        </Link>
        <button onClick={logout} className="text-xs text-muted-foreground">
          Выйти
        </button>
      </div>
      <h1 className="mt-12 font-display text-3xl uppercase tracking-[-0.04em] sm:text-5xl">
        Архив доказательств
      </h1>
      <div className="my-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {[
          ["Заполнено номеров", `${cases.length} / 105`],
          ["Опубликовано", cases.filter((c) => c.status === "published").length],
          ["Черновики", cases.filter((c) => c.status === "draft").length],
          ["На проверке", cases.filter((c) => c.status === "review").length],
        ].map(([label, value]) => (
          <div key={label} className="border-y border-line-strong py-6">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-4 font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_220px_auto]">
        <input
          aria-label="Поиск досье"
          placeholder="Номер, имя, заголовок, категория"
          className="archive-field"
          value={q}
          onChange={(e) =>
            void navigate({ search: (prev) => ({ ...prev, q: e.target.value || undefined }) })
          }
        />
        <select
          aria-label="Фильтр по статусу"
          className="archive-field"
          value={status}
          onChange={(e) =>
            void navigate({ search: (prev) => ({ ...prev, status: e.target.value || undefined }) })
          }
        >
          <option value="">Все статусы</option>
          {Object.entries(statuses).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <button
          disabled={create.isPending || cases.length === 105}
          onClick={() => void newCase()}
          className="metal-cta px-6 py-3 text-xs uppercase disabled:opacity-40"
        >
          Создать кейс
        </button>
      </div>
      {message && (
        <p role="status" className="mt-6 text-sm">
          {message}
        </p>
      )}
      <div className="mt-10">
        {filtered.length ? (
          filtered.map((c) => (
            <div
              key={c.id}
              className="grid items-center gap-5 border-b border-line-strong py-6 sm:grid-cols-[70px_1fr_150px_auto]"
            >
              <span className="font-display text-2xl text-chrome-dark">
                {archiveNumber(c.number)}
              </span>
              <div>
                <p className="text-base">{c.name || "Имя не заполнено"}</p>
                <p className="mt-2 text-xs text-muted-foreground">{c.title || "Новый черновик"}</p>
              </div>
              <span className="text-xs text-chrome-mid">
                {statuses[c.status as keyof typeof statuses]}
              </span>
              <div className="flex gap-5 text-xs">
                <button onClick={() => setSelected(c)}>Редактировать</button>
                <button
                  disabled={deletion.isPending}
                  onClick={async () => {
                    if (
                      !window.confirm(
                        `Удалить досье ${archiveNumber(c.number)} и все материалы? Это необратимо.`,
                      )
                    )
                      return;
                    try {
                      const result = await deletion.mutateAsync({ data: { id: c.id } });
                      if (!result.cleanup)
                        setMessage("Досье удалено. Часть файлов не удалось очистить.");
                    } catch {}
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="border-y border-line-strong py-20 text-center">
            <p className="font-display text-xl">
              {cases.length ? "Ничего не найдено" : "Первое досье начинается здесь"}
            </p>
            <p className="mt-5 text-sm text-muted-foreground">
              {cases.length
                ? "Измените поиск или фильтр."
                : "Создайте кейс, добавьте историю и материалы. До публикации его видите только вы."}
            </p>
          </div>
        )}
      </div>
      <p className="mt-10 text-xs leading-7 text-muted-foreground">
        Вместимость архива — 105. Статус и подтверждение назначаются вручную. Публикация требует
        согласия участника и проверки приватности.
      </p>
    </div>
  );
}
