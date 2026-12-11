import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import valueSculpture from "@/assets/value-core-sculpture.jpg";
import { cn } from "@/lib/utils";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";
import { CinematicScene } from "./cinematic-scene";

export function ValueSection() {
  return (
    <section id="value" className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <ChapterHeading
          number="07"
          eyebrow="Ценность системы"
          title={<>Ты получаешь не информацию.<br /><span className="text-chrome">Ты получаешь систему.</span></>}
          description="Каждый элемент усиливает другой: от понимания модели до практических действий и обратной связи."
        />

        <div className="relative mt-16 min-h-[760px] lg:mt-24 lg:min-h-[820px]">
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 0.8, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_75%)] absolute left-1/2 top-1/2 h-[92%] w-full max-w-3xl -translate-x-1/2 -translate-y-1/2"
          >
            <CinematicScene src={valueSculpture} alt="Четыре металлических элемента вокруг центрального источника света" className="h-full" />
          </motion.div>

          <div className="relative grid gap-14 py-12 sm:grid-cols-2 lg:h-full lg:grid-rows-2 lg:gap-x-32 lg:gap-y-64 lg:py-0">
            {siteConfig.value.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.16} className={cn("flex", index % 2 === 1 ? "lg:justify-end lg:text-right" : "", index >= 2 && "lg:items-end")}>
                <div className="max-w-xs border-t border-chrome-dark/70 pt-5">
                  <div className={cn("flex items-baseline gap-4", index % 2 === 1 && "lg:flex-row-reverse")}>
                    <span className="font-display text-[10px] text-chrome-dark">{item.number}</span>
                    <h3 className="font-display text-xl font-semibold uppercase tracking-[-0.03em]">{item.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="relative mx-auto -mt-2 max-w-3xl text-center">
          <p className="font-display text-xl font-semibold uppercase tracking-[-0.03em] sm:text-2xl">Каждый элемент усиливает другой.</p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground">Теория помогает разобраться. Инструменты — применять знания. Окружение и наставничество поддерживают движение в рамках выбранного формата.</p>
          <ReusableButton href="#decision" className="mt-8">Сделать следующий шаг</ReusableButton>
        </Reveal>
      </div>
    </section>
  );
}
