import { animate, motion, useMotionValue, useTransform, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { partnerOffers } from "@/config/offers";
import { siteConfig } from "@/config/site";
import { formatRubles, sumSelectedOffers } from "@/lib/calculator";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui";

const TOTAL = sumSelectedOffers(partnerOffers, new Set(partnerOffers.map((o) => o.id)));
const PEAK = "polygon(0% 100%, 12% 78%, 22% 70%, 33% 52%, 42% 40%, 50% 8%, 58% 36%, 66% 46%, 76% 62%, 88% 74%, 100% 100%)";

export function OffersCalculatorSection() {
  const still = useReducedMotion();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const total = useMemo(() => sumSelectedOffers(partnerOffers, selected), [selected]);
  const fill = TOTAL ? total / TOTAL : 0;

  const value = useMotionValue(0);
  const text = useTransform(value, (v) => formatRubles(v));
  useEffect(() => {
    const c = animate(value, total, { duration: still ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [total, value, still]);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section id="offers-calculator" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.35fr_0.85fr] lg:px-14">
        <div className="relative min-w-0">
          <Reveal>
            <div className="mb-6 flex items-center gap-4">
              <span className="font-display text-xs font-semibold tracking-[0.18em] text-foreground">06 / 09</span>
              <span className="h-px w-10 bg-line-strong" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Калькулятор офферов</span>
            </div>
            <h2 className="max-w-4xl text-balance font-display text-[clamp(2rem,4.6vw,4.6rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.045em] text-foreground">
              Сколько можно получить с одного человека?
            </h2>
            <p className="mt-6 max-w-2xl border-l-2 border-destructive pl-4 text-base leading-7 text-muted-foreground md:text-lg">
              Один клиент — несколько возможностей для заработка. Выбирай доступные офферы и смотри, какую сумму можно собрать вместе.
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-chrome-mid">Собери свою вершину.</p>
          </Reveal>

          <div className="relative mt-10 min-h-[380px] sm:min-h-[460px]">
            <div className="relative z-10">
              <motion.p className="font-display text-[clamp(3.5rem,9vw,8rem)] font-extrabold leading-none tracking-[-0.06em] text-chrome">{text}</motion.p>
              <p className="mt-4 max-w-xs text-sm font-semibold uppercase leading-5 tracking-wide text-muted-foreground">Потенциальное вознаграждение с одного человека</p>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 ml-auto h-[340px] w-full max-w-[720px] sm:h-[420px] lg:w-[80%]" aria-hidden>
              <div className="absolute inset-0" style={{ clipPath: PEAK }}>
                <img src={siteConfig.images.mountain} alt="" className="h-full w-full object-cover opacity-70 grayscale" />
                <motion.div
                  className="absolute inset-x-0 bottom-0 bg-linear-to-t from-chrome-mid/80 via-chrome-highlight/70 to-chrome-highlight/40 mix-blend-screen"
                  initial={false}
                  animate={{ height: `${fill * 100}%` }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="absolute inset-x-0 top-0 h-px bg-foreground/90 shadow-[0_0_18px_var(--chrome-highlight)]" />
                </motion.div>
              </div>
              <span className={cn("absolute left-1/2 top-[8%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-destructive shadow-[0_0_22px_6px_var(--destructive)] transition-opacity duration-700", fill >= 1 ? "opacity-100" : "opacity-40")} />
            </div>
          </div>
        </div>

        <Reveal className="min-w-0 self-center" y={30}>
          <div className="metal-panel rounded-lg border border-line-strong p-5 sm:p-7">
            <h3 className="font-display text-lg font-bold uppercase text-foreground">Твой набор офферов</h3>
            <p className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">Выбери предложения, которые хочешь включить в расчёт</p>
            <ul className="mt-5 border-t border-line-strong">
              {partnerOffers.map((offer, i) => {
                const on = selected.has(offer.id);
                return (
                  <li key={offer.id} className="border-b border-line-strong">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => toggle(offer.id)}
                      className={cn("grid w-full grid-cols-[2rem_minmax(0,1fr)_auto_auto] items-center gap-3 px-2 py-3 text-left transition", on ? "bg-surface-2 shadow-[inset_2px_0_0_var(--chrome-highlight)]" : "hover:bg-surface/60")}
                    >
                      <span className="font-display text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <span className="truncate text-sm font-semibold uppercase text-foreground">{offer.label}</span>
                      <span className="font-display text-sm font-semibold text-chrome-mid">{formatRubles(offer.reward)}</span>
                      <span className={cn("flex h-5 w-5 items-center justify-center rounded-[3px] border transition", on ? "border-foreground bg-foreground text-background" : "border-chrome-dark")}>
                        {on ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                <p>Выбрано офферов: <span className="font-semibold text-foreground">{selected.size} из {partnerOffers.length}</span></p>
                <p className="mt-1">Общий потенциал: <span className="font-semibold text-foreground">{formatRubles(total)}</span></p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setSelected(new Set(partnerOffers.map((o) => o.id)))} className="min-h-10 rounded-sm bg-primary px-4 font-display text-[10px] font-bold uppercase text-primary-foreground transition hover:bg-chrome-highlight">Выбрать всё</button>
                <button type="button" onClick={() => setSelected(new Set())} className="min-h-10 rounded-sm border border-line-strong px-4 font-display text-[10px] font-bold uppercase text-foreground transition hover:border-chrome-mid">Сбросить</button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <p className="mx-auto mt-12 max-w-[1500px] border-t border-border px-5 pt-6 text-xs leading-5 text-muted-foreground sm:px-8 lg:px-14">
        Расчёт носит ознакомительный характер и не является обещанием или гарантией дохода. Фактическое вознаграждение зависит от условий партнёрских программ и выполнения требований. Получение вознаграждения по всем выбранным офферам одновременно не гарантируется.
      </p>
    </section>
  );
}
