import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Вход в архив — ВЕРШИНА" },
      { name: "description", content: "Закрытый доступ к управлению архивом ВЕРШИНА" },
      { property: "og:title", content: "Вход — ВЕРШИНА" },
      { property: "og:description", content: "Управление архивом" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});
function AuthPage() {
  const navigate = Route.useNavigate();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setMessage("Если аккаунт существует, письмо для восстановления отправлено.");
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/auth" },
        });
        if (error) throw error;
        setMessage(
          "Проверьте почту и подтвердите email. Затем войдите. Регистрация сама по себе не даёт права администратора.",
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await navigate({ to: "/admin" });
      }
    } catch {
      setMessage(
        "Не удалось выполнить запрос. Проверьте email, пароль и подтверждение почты; попробуйте снова.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-lg px-6 py-20">
      <Link to="/" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        ← ВЕРШИНА
      </Link>
      <p className="mt-16 text-[10px] uppercase tracking-[0.25em] text-chrome-dark">
        Архив / закрытый доступ
      </p>
      <h1 className="mt-5 font-display text-3xl uppercase tracking-[-0.04em]">
        {mode === "login"
          ? "Вход администратора"
          : mode === "signup"
            ? "Создать аккаунт"
            : "Восстановить доступ"}
      </h1>
      <p className="mt-6 text-sm leading-7 text-muted-foreground">
        Управлять досье могут только назначенные администраторы.
      </p>
      <form onSubmit={submit} className="mt-10 space-y-6">
        <label className="block text-xs text-chrome-mid">
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="archive-field mt-3"
          />
        </label>
        {mode !== "forgot" && (
          <label className="block text-xs text-chrome-mid">
            Пароль
            <input
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              minLength={8}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="archive-field mt-3"
            />
          </label>
        )}
        <button
          disabled={busy}
          className="metal-cta min-h-12 w-full px-6 text-xs uppercase disabled:opacity-50"
        >
          {busy
            ? "Подождите…"
            : mode === "login"
              ? "Войти"
              : mode === "signup"
                ? "Зарегистрироваться"
                : "Отправить письмо"}
        </button>
      </form>
      {message && (
        <p role="status" className="mt-6 text-sm leading-7 text-chrome-mid">
          {message}
        </p>
      )}
      <div className="mt-8 flex flex-wrap gap-5 text-xs text-muted-foreground">
        <button
          onClick={() => {
            setMode(mode === "signup" ? "login" : "signup");
            setMessage("");
          }}
        >
          {mode === "signup" ? "Уже есть аккаунт" : "Создать аккаунт"}
        </button>
        <button
          onClick={() => {
            setMode(mode === "forgot" ? "login" : "forgot");
            setMessage("");
          }}
        >
          {mode === "forgot" ? "Вернуться ко входу" : "Забыли пароль?"}
        </button>
      </div>
    </div>
  );
}
