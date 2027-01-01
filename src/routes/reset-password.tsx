import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Новый пароль — ВЕРШИНА" },
      { name: "description", content: "Восстановление доступа к архиву" },
      { property: "og:title", content: "Новый пароль — ВЕРШИНА" },
      { property: "og:description", content: "Восстановление доступа" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPage,
});
function ResetPage() {
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    if (hash.get("type") === "recovery") setRecovery(true);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== repeat) {
      setMessage("Пароли не совпадают.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(
      error
        ? "Не удалось обновить пароль. Запросите новую ссылку."
        : "Пароль обновлён. Теперь можно войти.",
    );
    setBusy(false);
  }
  return (
    <div className="mx-auto max-w-lg px-6 py-24">
      <h1 className="font-display text-3xl">Новый пароль</h1>
      {recovery ? (
        <form className="mt-10 space-y-6" onSubmit={submit}>
          <label className="block text-sm">
            Новый пароль
            <input
              className="archive-field mt-3"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label className="block text-sm">
            Повторите пароль
            <input
              className="archive-field mt-3"
              type="password"
              minLength={8}
              required
              value={repeat}
              onChange={(e) => setRepeat(e.target.value)}
            />
          </label>
          <button disabled={busy} className="metal-cta px-6 py-4">
            Сохранить пароль
          </button>
        </form>
      ) : (
        <p className="mt-6 text-muted-foreground">
          Откройте эту страницу по ссылке восстановления из письма.
        </p>
      )}
      <p role="status" className="mt-6 text-sm">
        {message}
      </p>
      <Link to="/auth" className="mt-8 inline-block text-chrome-mid">
        Вернуться ко входу
      </Link>
    </div>
  );
}
