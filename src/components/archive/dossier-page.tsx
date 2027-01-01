import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FileCheck2, Minus, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { archiveNumber, type Dossier } from "@/lib/archive";
import { ArchiveReveal as Reveal } from "./archive-reveal";
export function DossierPage({
  dossier: c,
  preview = false,
}: {
  dossier: Dossier;
  preview?: boolean;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const current = selected === null ? undefined : c.evidence[selected];
  const sections = [
    ["01", "Стартовая ситуация", c.start_situation],
    ["02", "Сложности", c.difficulties],
    ["03", "Действия ученика", c.actions],
    ["04", "Стратегия", c.strategy],
    ["05", "История пути", c.story],
    ["06", "Итоговый результат", c.result],
  ];
  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-[1400px] px-5 py-8 sm:px-10">
        <div className="flex justify-between border-b border-line-strong pb-6 text-[10px] uppercase tracking-[0.2em]">
          <Link to="/" hash="results" className="flex items-center gap-3 text-chrome-mid">
            <ArrowLeft className="size-4" />В архив
          </Link>
          <span className="text-muted-foreground">
            {preview ? "Закрытый предпросмотр" : "Archive of proof"}
          </span>
        </div>
        <div className="grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Архивная запись / {archiveNumber(c.number)}
            </p>
            <h1 className="mt-8 break-words font-display text-[clamp(2.5rem,6vw,6rem)] font-extrabold uppercase leading-tight tracking-[-0.06em]">
              {c.name || "Имя не заполнено"}
            </h1>
            <h2 className="mt-8 max-w-2xl font-display text-xl leading-relaxed text-chrome-mid sm:text-2xl">
              {c.title || "Заголовок не заполнен"}
            </h2>
            <div className="mt-10 border-y border-line-strong py-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {c.result_type || "Тип результата не указан"}
                {c.period && ` / ${c.period}`}
              </p>
              <p className="mt-4 whitespace-pre-wrap text-xl leading-8 text-foreground">
                {c.result}
              </p>
            </div>
            <p className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
              <FileCheck2 className="size-4" />
              {c.verified ? "Подтверждён администратором" : "Не отмечен как подтверждённый"} ·{" "}
              {c.evidence.length} материалов
            </p>
          </div>
          {c.photo_url && (
            <img
              src={c.photo_url}
              alt={c.name}
              width={800}
              height={1000}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover grayscale"
            />
          )}
        </div>
        <div className="border-t border-line-strong">
          {sections.map(([n, title, text]) => (
            <Reveal
              key={n}
              className="grid gap-5 border-b border-border py-10 lg:grid-cols-[0.5fr_1fr]"
            >
              <h2 className="font-display text-sm uppercase tracking-[-0.02em]">
                <span className="mr-5 text-chrome-dark">{n}</span>
                {title}
              </h2>
              <p className="max-w-3xl whitespace-pre-wrap text-base leading-8 text-chrome-mid">
                {text || "Сведения не предоставлены."}
              </p>
            </Reveal>
          ))}
        </div>
        <div className="py-14">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            07 / Материалы
          </p>
          <h2 className="mt-5 font-display text-3xl font-semibold uppercase tracking-[-0.04em]">
            Галерея доказательств
          </h2>
          {c.evidence.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.evidence.map((e, i) => (
                <button
                  key={e.id}
                  onClick={() => {
                    setSelected(i);
                    setZoom(1);
                  }}
                  className="group text-left focus-visible:outline-2 focus-visible:outline-chrome-mid"
                  aria-label={`Открыть материал ${i + 1}`}
                >
                  <div className="aspect-[4/3] overflow-hidden border border-line-strong bg-surface">
                    <img
                      src={e.url}
                      alt={e.caption || `Материал ${i + 1}`}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="size-full object-contain transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-xs leading-6 text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} / {e.caption || "Без подписи"}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-muted-foreground">
              Подтверждающие материалы пока не добавлены.
            </p>
          )}
        </div>
        <p className="border-t border-line-strong py-8 text-xs leading-6 text-muted-foreground">
          Результат индивидуален и не гарантирует аналогичного дохода. Материалы публикуются с
          разрешения участника.
        </p>
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="flex h-[92dvh] w-[95vw] max-w-6xl flex-col border-line-strong bg-background p-5">
          <DialogTitle className="pr-8 text-sm">
            Материал {selected === null ? 0 : selected + 1} / {c.evidence.length}
          </DialogTitle>
          <DialogDescription>{current?.caption || "Подтверждающий материал"}</DialogDescription>
          <div className="min-h-0 flex-1 overflow-auto bg-surface">
            {current && (
              <img
                src={current.url}
                alt={current.caption || "Подтверждающий материал"}
                className="mx-auto h-full object-contain"
                style={{ maxWidth: "none", width: `${zoom * 100}%` }}
              />
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              aria-label="Предыдущий материал"
              disabled={selected === 0}
              onClick={() => {
                setSelected((selected ?? 0) - 1);
                setZoom(1);
              }}
              className="p-3 disabled:opacity-30"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              aria-label="Уменьшить материал"
              onClick={() => setZoom(Math.max(1, zoom - 0.5))}
              className="p-3"
            >
              <Minus className="size-4" />
            </button>
            <span className="text-xs text-muted-foreground">{zoom * 100}%</span>
            <button
              aria-label="Увеличить материал"
              onClick={() => setZoom(Math.min(3, zoom + 0.5))}
              className="p-3"
            >
              <Plus className="size-4" />
            </button>
            <button
              aria-label="Следующий материал"
              disabled={selected === c.evidence.length - 1}
              onClick={() => {
                setSelected((selected ?? 0) + 1);
                setZoom(1);
              }}
              className="p-3 disabled:opacity-30"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
