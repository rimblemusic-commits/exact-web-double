import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatRubles } from "@/lib/calculator";
import { cn } from "@/lib/utils";
import { MentoringDetails } from "./mentoring-details";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <ChapterHeading
          number="05"
          eyebrow="Тарифы"
          title={<>Выбери свой формат<br className="hidden sm:block" /> движения к вершине.</>}
          description="Три формата участия. Один путь к освоению системы арбитража на РКО."
        />

        <div className="mt-20 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {siteConfig.tiers.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 0.1} className={cn(tier.highlighted && "lg:-translate-y-5")}>
              <article className={cn("lift-card relative flex h-full min-h-[540px] flex-col rounded-lg border p-6 sm:p-8", tier.highlighted ? "chrome-border-glow metal-panel border-chrome-dark shadow-[0_30px_90px_-45px_var(--chrome-dark)]" : "border-line-strong bg-surface/55")}>
                {tier.highlighted ? <div className="absolute inset-x-16 top-0 h-px bg-chrome-highlight shadow-[0_0_24px_var(--chrome-dark)]" /> : null}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-[10px] text-muted-foreground">{tier.number}</p>
                    <h3 className="mt-3 max-w-xs font-display text-sm font-semibold uppercase leading-5 tracking-[-0.02em] text-chrome-mid">{tier.name}</h3>
                  </div>
                  {tier.highlighted ? <span className="border border-chrome-dark px-2.5 py-1 text-[9px] font-semibold uppercase tracking-widest text-chrome-highlight">Основной</span> : null}
                </div>

                <p className="mt-10 whitespace-nowrap font-display text-[clamp(2rem,3.2vw,4rem)] font-bold leading-none tracking-[-0.065em] text-foreground">{formatRubles(tier.price)}</p>
                {tier.guarantee ? <p className="text-guarantee mt-3 font-display text-[11px] font-bold uppercase tracking-[0.22em]">Гарантия</p> : null}
                <p className="mt-5 min-h-12 text-sm leading-6 text-muted-foreground">{tier.description}</p>

                {tier.features.length ? (
                  <ul className="mt-8 space-y-3 border-t border-line-strong pt-7">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-chrome-mid">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-chrome-dark" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-8 border-t border-line-strong pt-7 text-sm leading-6 text-muted-foreground">Состав тарифа уточняется при открытии набора.</div>
                )}

                {tier.id === "mentoring" ? <MentoringDetails /> : null}

                <div className="mt-auto pt-9">
                  {tier.closed ? (
                    <button type="button" disabled className="min-h-12 w-full cursor-not-allowed rounded-sm border border-line-strong bg-background/30 px-5 font-display text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Набор закрыт</button>
                  ) : (
                    <ReusableButton href={siteConfig.telegramUrl} external variant={tier.highlighted ? "primary" : "secondary"} className="w-full">{tier.cta}</ReusableButton>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12" delay={0.15}>
          <p className="max-w-2xl font-display text-xl font-semibold uppercase leading-snug tracking-[-0.04em] text-chrome-mid sm:text-2xl">Твоя точка старта определяет<br /><span className="text-muted-foreground">твой следующий уровень.</span></p>
        </Reveal>
      </div>
    </section>
  );
}
