import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import { calculatePotential, clientsForGoal, formatRubles } from "@/lib/calculator";
import { cn } from "@/lib/utils";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";

export function CalculatorSection() {
  const [selectedGoal, setSelectedGoal] = useState("travel");
  const [goal, setGoal] = useState<number>(siteConfig.calculator.defaultGoal);
  const [reward, setReward] = useState<number>(siteConfig.calculator.defaultReward);
  const [clients, setClients] = useState(5);

  const potential = useMemo(() => calculatePotential(clients, reward), [clients, reward]);
  const neededClients = useMemo(() => clientsForGoal(goal, reward), [goal, reward]);

  return (
    <section id="calculator" className="relative overflow-hidden bg-surface/25 py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <ChapterHeading
          number="06"
          eyebrow="Калькулятор потенциала"
          title={<>Сколько лидов отделяет<br className="hidden md:block" /> тебя от твоей цели?</>}
          description="У каждой цели есть конкретная математика. Измени значения и посмотри пример расчёта в реальном времени."
        />

        <Reveal className="mt-16" y={45}>
          <div className="metal-panel overflow-hidden rounded-lg border border-chrome-dark/70">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-strong px-5 py-4 sm:px-8">
              <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-chrome-mid">Интерактивный расчёт</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Демонстрационные значения — пример</span>
            </div>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="space-y-7 p-5 sm:p-8 lg:p-10">
                <label className="block">
                  <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Твоя финансовая цель</span>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={goal}
                      onChange={(event) => { setGoal(Number(event.target.value)); setSelectedGoal("custom"); }}
                      className="h-16 w-full rounded-sm border border-line-strong bg-background/55 px-5 pr-10 font-display text-2xl font-semibold tracking-[-0.04em] text-foreground outline-none transition focus:border-chrome-dark"
                    />
                    <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xl text-muted-foreground">₽</span>
                  </div>
                </label>

                <label className="block">
                  <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Вознаграждение за одного клиента — пример</span>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={reward}
                      onChange={(event) => setReward(Number(event.target.value))}
                      className="h-16 w-full rounded-sm border border-line-strong bg-background/55 px-5 pr-10 font-display text-2xl font-semibold tracking-[-0.04em] text-foreground outline-none transition focus:border-chrome-dark"
                    />
                    <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xl text-muted-foreground">₽</span>
                  </div>
                </label>

                <div>
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <label htmlFor="clients" className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Сколько клиентов ты готов привести?</label>
                    <output htmlFor="clients" className="font-display text-2xl font-semibold text-foreground">{clients}</output>
                  </div>
                  <input id="clients" type="range" min="1" max="30" step="1" value={clients} onChange={(event) => setClients(Number(event.target.value))} className="chrome-range w-full" />
                  <div className="mt-2 flex justify-between text-[10px] text-muted-foreground"><span>1</span><span>30</span></div>
                </div>
              </div>

              <div className="flex min-h-[360px] flex-col justify-center border-t border-line-strong bg-background/35 p-6 sm:p-10 lg:border-l lg:border-t-0" aria-live="polite">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Расчётный потенциал</p>
                <motion.p key={potential} initial={{ opacity: 0.45, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 break-words font-display text-[clamp(2.8rem,6vw,6rem)] font-bold leading-none tracking-[-0.065em] text-chrome">
                  {formatRubles(potential)}
                </motion.p>
                <div className="mt-8 border-t border-line-strong pt-6">
                  <p className="text-lg text-chrome-mid">{clients} {pluralizeClients(clients)} × {formatRubles(reward)}</p>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    Для цели {formatRubles(goal)}: <span className="font-semibold text-foreground">{neededClients === null ? "укажи вознаграждение" : `${neededClients} ${pluralizeClients(neededClients)}`}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {siteConfig.calculator.goals.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.045} y={16}>
              <button
                type="button"
                onClick={() => { setSelectedGoal(item.id); setGoal(item.amount); }}
                className={cn("flex min-h-28 w-full flex-col justify-between rounded-sm border p-4 text-left transition", selectedGoal === item.id ? "border-chrome-dark bg-surface-2" : "border-line-strong bg-surface/35 hover:border-chrome-dark/60")}
              >
                <span className="font-display text-[9px] text-muted-foreground">0{index + 1}</span>
                <span>
                  <span className="block text-xs font-semibold text-foreground">{item.label}</span>
                  <span className="mt-1 block text-[10px] text-muted-foreground">{formatRubles(item.amount)}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
          <p className="max-w-4xl text-xs leading-5 text-muted-foreground">Расчёт носит ознакомительный характер и не является обещанием дохода. Фактическое вознаграждение зависит от условий банковских и партнёрских программ, подтверждения заявок и других факторов.</p>
          <ReusableButton href="#system" variant="secondary" className="shrink-0">Изучить систему</ReusableButton>
        </Reveal>
      </div>
    </section>
  );
}

function pluralizeClients(value: number) {
  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 === 1 && mod100 !== 11) return "клиент";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "клиента";
  return "клиентов";
}
