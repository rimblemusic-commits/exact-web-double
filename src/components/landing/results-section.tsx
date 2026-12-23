import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";

export function ResultsSection() {
  return (
    <section id="results" className="relative py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.45fr] lg:items-end">
          <ChapterHeading
            number="03"
            eyebrow="Результаты"
            title={<>Результаты говорят<br className="hidden sm:block" /> громче слов.</>}
            description="За каждой цифрой — человек, своя точка старта и собственный путь в арбитраже на РКО."
          />
          <Reveal delay={0.2} className="lg:border-l lg:border-line-strong lg:pl-8 lg:pb-2">
            <p className="font-display text-lg font-semibold uppercase leading-snug tracking-[-0.03em] text-chrome-mid">Не обещания.<br />Истории учеников.</p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-x-6 gap-y-20 lg:grid-cols-12">
          {siteConfig.results.map((result, index) => (
            <Reveal
              key={result.number}
              delay={(index % 2) * 0.12}
              className={cn(
                "min-w-0",
                index === 0 && "lg:col-span-7",
                index === 1 && "lg:col-span-5 lg:pt-24",
                index === 2 && "lg:col-span-5",
                index === 3 && "lg:col-span-7 lg:pt-16",
              )}
            >
              <article className={cn("group border-t border-line-strong pt-4", (index === 0 || index === 3) && "sm:grid sm:grid-cols-[1.05fr_0.95fr] sm:gap-7")}>
                <div className={cn("relative overflow-hidden bg-surface", index === 1 || index === 2 ? "aspect-[4/3]" : "aspect-[4/3] sm:aspect-auto sm:min-h-[350px]")}>
                  <img
                    src={result.image}
                    alt={`${result.name}, ${result.age}`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-1000 ease-out group-hover:scale-[1.025] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,color-mix(in_oklab,var(--background)_45%,transparent),transparent_50%)]" />
                  <span className="absolute left-4 top-4 font-display text-[10px] tracking-widest text-chrome-highlight">{result.number}</span>
                </div>
                <div className="flex flex-col justify-between pt-6 sm:pb-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{result.name}, {result.age}</p>
                    <p className="mt-5 font-display text-[clamp(2.1rem,4vw,4rem)] font-bold leading-none tracking-[-0.06em] text-foreground">{result.amount}</p>
                    <p className="mt-2 font-display text-xs font-semibold uppercase tracking-[0.06em] text-chrome-dark">{result.label}</p>
                  </div>
                  <p className="mt-7 max-w-md text-sm leading-6 text-muted-foreground">{result.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 border-y border-border py-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <h3 className="max-w-3xl font-display text-2xl font-semibold uppercase leading-tight tracking-[-0.04em] sm:text-3xl">У каждого своя точка старта.<br /><span className="text-muted-foreground">Важно — куда ты движешься.</span></h3>
              <p className="mt-5 max-w-4xl text-xs leading-5 text-muted-foreground">Результаты индивидуальны и не гарантируют аналогичного дохода. Фактические результаты зависят от действий участника и условий партнёрских программ.</p>
            </div>
            <ReusableButton href="#system" variant="secondary">Хочу освоить эту систему</ReusableButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
