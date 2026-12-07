import { ArrowUpRight, Check, ChevronDown, Handshake, RadioTower, UserRound, Workflow } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mentoringDetails } from "@/config/mentoring";
import { siteConfig } from "@/config/site";
import { formatRubles } from "@/lib/calculator";
import { cn } from "@/lib/utils";
import { ReusableButton } from "./ui";

const icons = [UserRound, Handshake, RadioTower, Workflow];

export function MentoringDetails() {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group mt-7 inline-flex min-h-11 w-full items-center justify-between border-y border-line-strong py-3 text-left font-display text-[10px] font-bold uppercase tracking-[0.1em] text-chrome-mid transition-colors hover:border-chrome-dark hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Подробнее о наставничестве</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </DialogTrigger>
      <DialogContent className="block h-[92dvh] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-lg border-line-strong bg-background p-0 shadow-[0_40px_140px_-30px_var(--chrome-dark)] sm:w-[calc(100%-3rem)]">
        <div className="relative overflow-hidden border-b border-line-strong px-6 pb-10 pt-16 sm:px-10 sm:pb-14 sm:pt-20 lg:px-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--surface-2),transparent_62%)] opacity-70" />
          <DialogHeader className="relative max-w-5xl text-left">
            <p className="mb-6 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome-dark">02 / Наставничество</p>
            <DialogTitle className="text-balance font-display text-[clamp(1.65rem,3.7vw,3.75rem)] font-bold uppercase leading-[1.06] tracking-[-0.045em] text-foreground">
              {mentoringDetails.title}
            </DialogTitle>
            <DialogDescription className="mt-6 max-w-3xl text-base leading-7 text-chrome-mid sm:text-lg sm:leading-8">
              {mentoringDetails.subtitle}
            </DialogDescription>
          </DialogHeader>
        </div>

        <ol className="px-6 sm:px-10 lg:px-16">
          {mentoringDetails.benefits.map((benefit, index) => {
            const Icon = icons[index] ?? UserRound;
            return (
              <li
                key={benefit.number}
                className={cn(
                  "relative grid gap-7 border-b border-line-strong py-10 sm:py-14 lg:grid-cols-[100px_minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10",
                  index % 2 === 1 && "lg:pl-12",
                )}
              >
                <div className="flex items-start justify-between lg:block">
                  <span className="font-display text-5xl font-bold tracking-[-0.07em] text-surface-2 sm:text-6xl">{benefit.number}</span>
                  <Icon className="h-8 w-8 stroke-[1.1] text-chrome-dark lg:mt-8" />
                </div>
                <h3 className="max-w-md font-display text-xl font-semibold uppercase leading-[1.2] tracking-[-0.035em] text-foreground sm:text-2xl">
                  {benefit.title}
                </h3>
                <div>
                  <ul className="space-y-3">
                    {benefit.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-6 text-chrome-mid sm:text-base sm:leading-7">
                        <Check className="mt-1.5 h-3.5 w-3.5 shrink-0 text-chrome-dark" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-l border-chrome-dark pl-5 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                    {benefit.summary}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <section aria-labelledby="mentoring-guarantee" className="px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
          <div className="metal-panel relative overflow-hidden rounded-lg border border-chrome-dark p-6 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-chrome-highlight opacity-60" />
            <div className="flex items-start justify-between gap-6">
              <p className="font-display text-xs font-semibold text-muted-foreground">{mentoringDetails.guarantee.number} / 05</p>
              <p className="text-guarantee font-display text-sm font-bold uppercase tracking-[0.26em]">{mentoringDetails.guarantee.label}</p>
            </div>
            <p className="mt-8 whitespace-nowrap font-display text-[clamp(2rem,9vw,6.5rem)] font-extrabold leading-none tracking-[-0.07em] text-chrome">
              {formatRubles(mentoringDetails.guarantee.amount)}
            </p>
            <div className="mt-10 grid gap-7 border-t border-line-strong pt-8 lg:grid-cols-2 lg:gap-14">
              <h3 id="mentoring-guarantee" className="font-display text-xl font-bold uppercase leading-[1.2] tracking-[-0.035em] text-foreground sm:text-3xl">
                {mentoringDetails.guarantee.title}
              </h3>
              <p className="text-sm leading-7 text-chrome-mid sm:text-base">{mentoringDetails.guarantee.text}.</p>
            </div>

            <div className="mt-10 border-t border-line-strong pt-6">
              <button
                type="button"
                aria-expanded={termsOpen}
                aria-controls="guarantee-terms"
                onClick={() => setTermsOpen((open) => !open)}
                className="flex min-h-11 w-full items-center justify-between gap-4 text-left font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-chrome-mid transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Подробные условия гарантии</span>
                <ChevronDown className={cn("h-5 w-5 shrink-0 transition-transform duration-300", termsOpen && "rotate-180")} />
              </button>
              <div id="guarantee-terms" hidden={!termsOpen} className="pt-5">
                <p className="max-w-3xl text-sm leading-6 text-chrome-mid">{mentoringDetails.guarantee.termsNote}</p>
                <p className="mt-5 text-sm font-semibold text-foreground">Перед оформлением необходимо зафиксировать:</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {mentoringDetails.guarantee.termsToConfirm.map((term) => (
                    <li key={term} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                      <span className="mt-3 h-px w-4 shrink-0 bg-chrome-dark" />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-line-strong px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <p className="max-w-2xl font-display text-lg font-semibold uppercase leading-[1.35] tracking-[-0.03em] text-chrome-mid sm:text-xl">
              {mentoringDetails.closing}
            </p>
            <ReusableButton href={siteConfig.telegramUrl} external className="w-full sm:w-auto lg:min-w-72">
              {mentoringDetails.cta}
            </ReusableButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
