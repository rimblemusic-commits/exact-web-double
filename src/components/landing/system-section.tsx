import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";

export function SystemSection() {
  const left = [siteConfig.system[0], siteConfig.system[2]];
  const right = [siteConfig.system[1], siteConfig.system[3]];

  return (
    <section id="system" className="relative overflow-hidden bg-surface/25 py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <ChapterHeading
          number="04"
          eyebrow="Система"
          title={<>Не просто обучение.<br /><span className="text-chrome">Полная система для старта.</span></>}
          description="Знания, инструменты, окружение и обратная связь объединены в одном пространстве. Всё необходимое — в последовательной системе."
        />

        <div className="relative mt-20 lg:mt-28">
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full text-line-strong lg:block" viewBox="0 0 1200 720" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <motion.path d="M280 180 H430 L550 310" stroke="currentColor" strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
            <motion.path d="M920 180 H770 L650 310" stroke="currentColor" strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.15 }} />
            <motion.path d="M280 540 H430 L550 410" stroke="currentColor" strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 }} />
            <motion.path d="M920 540 H770 L650 410" stroke="currentColor" strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.45 }} />
          </svg>

          <div className="relative grid items-center gap-16 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-8">
            <div className="space-y-16 lg:space-y-32">
              {left.map((item, index) => item ? <SystemItem key={item.number} item={item} delay={index * 0.15} /> : null)}
            </div>

            <Reveal className="relative order-first lg:order-none" y={50}>
              <div className="mountain-mask relative mx-auto h-[420px] max-w-[520px] sm:h-[560px] lg:h-[680px]">
                <motion.img
                  src={siteConfig.images.mountain}
                  alt="Центральная вершина системы ВЕРШИНА"
                  loading="lazy"
                  width={1600}
                  height={1200}
                  initial={{ scale: 1.08, opacity: 0.4 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-[72%_center]"
                />
              </div>
              <div className="absolute bottom-[12%] left-1/2 h-px w-24 -translate-x-1/2 bg-chrome-highlight shadow-[0_0_22px_var(--chrome-dark)]" />
            </Reveal>

            <div className="space-y-16 lg:space-y-32">
              {right.map((item, index) => item ? <SystemItem key={item.number} item={item} delay={0.1 + index * 0.15} align="right" /> : null)}
            </div>
          </div>
        </div>

        <Reveal className="mx-auto mt-16 max-w-3xl text-center lg:mt-4">
          <p className="font-display text-xl font-semibold uppercase leading-snug tracking-[-0.03em] sm:text-2xl">Ты получаешь не просто информацию.<br /><span className="text-muted-foreground">Ты получаешь инструменты для работы.</span></p>
          <ReusableButton href="#pricing" variant="secondary" className="mt-8">Выбрать формат обучения</ReusableButton>
        </Reveal>
      </div>
    </section>
  );
}

type SystemItemData = (typeof siteConfig.system)[number];

function SystemItem({ item, delay, align = "left" }: { item: SystemItemData; delay: number; align?: "left" | "right" }) {
  return (
    <Reveal delay={delay} className={align === "right" ? "lg:text-right" : ""}>
      <div className={align === "right" ? "lg:ml-auto lg:max-w-xs" : "max-w-xs"}>
        <span className="font-display text-6xl font-extrabold tracking-[-0.08em] text-surface-2">{item.number}</span>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{item.title}</p>
        <h3 className="mt-3 font-display text-xl font-semibold uppercase leading-tight tracking-[-0.04em]">{item.subtitle}</h3>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.text}</p>
      </div>
    </Reveal>
  );
}
