import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
export function ArchiveNotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-32">
      <p className="text-xs text-muted-foreground">АРХИВ / 404</p>
      <h1 className="mt-6 font-display text-3xl">Досье не опубликовано</h1>
      <p className="mt-5 text-muted-foreground">Этой записи нет в публичном архиве.</p>
      <Link to="/" hash="results" className="mt-8 inline-block text-chrome-mid">
        Вернуться в архив
      </Link>
    </div>
  );
}
export function ArchiveError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div role="alert" className="mx-auto max-w-xl px-6 py-24">
      <h1 className="font-display text-2xl">Не удалось загрузить архив</h1>
      <p className="mt-5 text-muted-foreground">Проверьте соединение и попробуйте снова.</p>
      <button
        className="metal-cta mt-8 px-6 py-3"
        onClick={async () => {
          await router.invalidate();
          reset();
        }}
      >
        Повторить загрузку
      </button>
    </div>
  );
}
