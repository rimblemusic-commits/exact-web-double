import { Link } from "@tanstack/react-router";
import { ArrowUpRight, FileCheck2, Fingerprint } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { archiveNumber, archiveProgress, type Dossier } from "@/lib/archive";
import { ArchiveReveal as Reveal } from "./archive-reveal";
export function ArchiveGallery({ cases }: { cases: Dossier[] }) {
  const reduced = useReducedMotion();
  const sorted = [...cases].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.number - b.number,
  );
  return (
    <section id="results" className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div className="mb-10 flex items-center justify-between border-b border-line-strong pb-5 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          <span>03 / ДОКАЗАТЕЛЬСТВА</span>
          <span className="hidden sm:block">ВЕРШИНА / ARCHIVE OF PROOF</span>
          <Fingerprint className="size-5 text-chrome-mid" />
        </div>
        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="relative z-10">
            <Reveal>
              <p className="mb-7 text-[10px] uppercase tracking-[0.3em] text-chrome-mid">
                Коллекция пройденных путей
              </p>
              <h2 className="font-display text-[clamp(1.25rem,3.3vw,3.6rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.055em]">
                105 историй.
                <br />
                <span className="text-chrome">105 подтверждений.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                За каждым результатом стоит реальный человек, конкретные действия и пройденный путь.
                Изучай истории учеников и знакомься с доказательствами их результатов.
              </p>
            </Reveal>
          </div>
          <Reveal
            className="archive-monument relative flex min-h-80 flex-col items-center justify-center sm:min-h-[440px]"
            delay={0.2}
          >
            <div aria-hidden className="archive-plates">
              <i />
              <i />
              <i />
            </div>
            <span className="relative font-display text-[clamp(7rem,14vw,14rem)] font-extrabold leading-none tracking-[-0.09em] text-chrome">
              105
            </span>
            <span className="relative mt-5 text-[10px] tracking-[0.35em] text-chrome-mid">
              ИСТОРИЙ УЧЕНИКОВ
            </span>
            <span className="relative mt-3 text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
              Общая вместимость архива
            </span>
          </Reveal>
        </div>
        <Reveal className="mt-16 grid gap-7 border-y border-line-strong py-7 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Архив открыт / заполнение</span>
              <span>{cases.length} / 105</span>
            </div>
            <div
              role="progressbar"
              aria-label="Заполнение архива"
              aria-valuemin={0}
              aria-valuemax={105}
              aria-valuenow={cases.length}
              className="mt-4 h-px bg-line-strong"
            >
              <motion.div
                initial={reduced ? false : { width: 0 }}
                whileInView={{ width: `${archiveProgress(cases.length)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="h-px bg-chrome-highlight"
              />
            </div>
          </div>
          <p className="text-xs text-chrome-mid">
            Опубликовано:{" "}
            <strong className="font-display text-xl text-foreground">{cases.length}</strong>
            <span className="ml-3 text-muted-foreground">досье</span>
          </p>
        </Reveal>
        {cases.length ? (
          <div className="archive-editorial mt-16">
            {sorted.map((c, i) => (
              <Reveal
                key={c.id}
                className={i < 6 ? "archive-feature" : "archive-compact"}
                delay={(i % 3) * 0.06}
              >
                <Link
                  to="/cases/$number"
                  params={{ number: archiveNumber(c.number) }}
                  className="archive-dossier group block h-full focus-visible:outline-2 focus-visible:outline-chrome-mid"
                >
                  <div className="flex items-center justify-between border-t border-line-strong py-4 text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-muted-foreground transition group-hover:text-foreground">
                      Досье / {archiveNumber(c.number)}
                    </span>
                    <span className="text-chrome-dark">{c.category || "История ученика"}</span>
                  </div>
                  {c.photo_url ? (
                    <div className="archive-photo relative overflow-hidden bg-surface">
                      <img
                        src={c.photo_url}
                        alt={c.name}
                        width={800}
                        height={1000}
                        loading="lazy"
                        className="size-full object-cover grayscale transition duration-700 group-hover:scale-[1.035] group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                        <span className="font-display text-5xl font-bold tracking-[-0.08em] text-chrome-mid/70">
                          {archiveNumber(c.number)}
                        </span>
                        <ArrowUpRight className="size-6 text-foreground" />
                      </div>
                    </div>
                  ) : (
                    <div className="metal-panel flex aspect-[4/3] items-center justify-center font-display text-8xl text-chrome-dark">
                      {archiveNumber(c.number)}
                    </div>
                  )}
                  <div className="archive-copy border-b border-line-strong py-6">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-chrome-mid">
                      {c.name}
                    </p>
                    <h3 className="mt-4 font-display text-lg font-semibold leading-relaxed tracking-[-0.04em] sm:text-xl">
                      {c.title}
                    </h3>
                    <p className="mt-5 text-sm leading-6 text-muted-foreground">{c.result}</p>
                    <div className="mt-5 flex flex-wrap gap-3 text-[9px] uppercase tracking-[0.12em] text-chrome-mid">
                      <span>{c.result_type}</span>
                      {c.period && <span>/ {c.period}</span>}
                    </div>
                    <div className="mt-7 flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <FileCheck2 className="size-3" />
                        {c.evidence.length ? `${c.evidence.length} материалов` : "Без материалов"}
                        {c.verified ? " · Проверено" : ""}
                      </span>
                      <span className="text-foreground opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                        Открыть досье
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="relative mt-16 overflow-hidden border border-line-strong bg-surface/30 px-6 py-12 sm:px-12 sm:py-20">
            <div
              className="absolute right-0 top-0 hidden h-full w-1/3 archive-empty-lines sm:block"
              aria-hidden
            />
            <p className="text-[10px] uppercase tracking-[0.25em] text-chrome-dark">
              Статус архива / 000
            </p>
            <h3 className="relative mt-6 max-w-2xl font-display text-2xl font-semibold uppercase leading-tight tracking-[-0.04em] sm:text-4xl">
              Доказательства
              <br />
              начинаются с фактов.
            </h3>
            <p className="relative mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
              Архив готов к наполнению. Здесь появятся реальные истории после публикации. Пустые
              записи не выдаются за результаты учеников.
            </p>
            <div className="mt-10 flex items-center gap-4 text-[9px] uppercase tracking-[0.18em] text-chrome-mid">
              <span className="size-1.5 bg-chrome-mid" />
              Ожидаем первое опубликованное досье
            </div>
          </Reveal>
        )}
        <div className="mt-12 grid gap-6 border-b border-border pb-10 sm:grid-cols-[1fr_auto]">
          <p className="max-w-2xl text-xs leading-6 text-muted-foreground">
            Результаты индивидуальны и не гарантируют аналогичного дохода. Наличие материалов не
            заменяет независимую проверку. Публикуются только сведения, разрешённые участником.
          </p>
          <a
            href="#system"
            className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.15em] text-chrome-mid"
          >
            К системе <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
