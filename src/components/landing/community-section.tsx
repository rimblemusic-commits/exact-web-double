import dubaiMeeting from "@/assets/dubai-community-meeting.png.asset.json";
import { community } from "@/config/community";
import { ChapterHeading, Reveal } from "./ui";

export function CommunitySection() {
  return (
    <section id="community" aria-labelledby="community-title" className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_40%,var(--surface-2),transparent_60%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <ChapterHeading number="05" eyebrow="За пределами обучения" title={<span id="community-title">Это больше,<br /><span className="text-chrome">чем обучение.</span></span>} />
        <Reveal className="mt-8 max-w-2xl lg:ml-auto" delay={0.12}>
          <p className="text-base leading-8 text-muted-foreground sm:text-lg">{community.description}</p>
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-10 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-y-16">
          <div className="flex flex-col justify-between gap-12 lg:py-5">
            <Reveal>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome-mid">Не только онлайн</p>
              <p className="mt-5 font-display text-2xl font-semibold uppercase leading-tight tracking-[-0.045em] sm:text-3xl">Люди.<br />Встречи.<br /><span className="text-muted-foreground">Новый взгляд.</span></p>
            </Reveal>
            <Direction item={community.directions[0]} />
          </div>

          <Reveal className="min-w-0" y={24}>
            <figure>
              <div className="relative overflow-hidden border border-line-strong bg-surface p-1.5 sm:p-2.5">
                <img src={dubaiMeeting.url} alt="Участники проекта ВЕРШИНА на реальной встрече в Дубае" width={588} height={326} loading="lazy" className="block h-auto w-full brightness-90 contrast-[1.08] saturate-[0.65]" />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_color-mix(in_oklab,var(--background)_35%,transparent)]" />
              </div>
              <figcaption className="mt-4 flex flex-wrap justify-between gap-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:text-[10px]">
                <span>DUBAI / COMMUNITY MEETING</span><span>Встреча участников проекта</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:pt-12"><Direction item={community.directions[1]} /></div>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
            <Direction item={community.directions[2]} />
            <div className="sm:pt-16"><Direction item={community.directions[3]} /></div>
          </div>
        </div>

        <Reveal className="mt-24 border-t border-line-strong pt-12 sm:mt-32 sm:pt-16">
          <p className="max-w-5xl text-balance font-display text-[clamp(1.6rem,3.5vw,3.7rem)] font-semibold uppercase leading-[1.15] tracking-[-0.045em]">Ты приходишь за знаниями.<br /><span className="text-chrome">Но становишься частью чего-то большего.</span></p>
          <p className="mt-8 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome-mid"><span className="neon-underline">ВЕРШИНА</span><span className="text-chrome-dark">/</span><span>ZARGAROV</span></p>
        </Reveal>
      </div>
    </section>
  );
}

function Direction({ item }: { item: (typeof community.directions)[number] }) {
  return (
    <Reveal className="min-w-0 border-t border-line-strong pt-5">
      <span className="font-display text-[10px] tracking-[0.15em] text-chrome-dark">{item.number} /</span>
      <h3 className="mt-4 font-display text-sm font-semibold uppercase leading-6 tracking-[-0.025em] text-foreground sm:text-base">{item.title}</h3>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{item.text}</p>
    </Reveal>
  );
}