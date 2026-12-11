import { motion } from "framer-motion";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";
import { AssemblyScene } from "./cinematic-scene";


export function MechanismSection() {
  const [active, setActive] = useState(0);
  return (
    <section id="mechanism" className="relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-1/2 bg-[radial-gradient(ellipse_at_top_right,var(--surface-2),transparent_68%)] opacity-50" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <ChapterHeading
          number="02"
          eyebrow="Механизм"
          title={<>Всё начинается<br className="hidden md:block" /> с простого действия.</>}
          description="Арбитраж на РКО — это работа с банковскими партнёрскими программами. Четыре последовательных этапа образуют понятный механизм."
        />

        <AssemblyScene />
        <div className="mechanism-steps relative mt-8 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">

          {siteConfig.mechanism.map((step, index) => {
            return (
              <motion.article
                key={step.number}
                onViewportEnter={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                viewport={{ amount: 0.55 }}
                className="group relative lg:px-4"
              >
                <Reveal delay={index * 0.12}>
                  <p className="mb-4 font-display text-xs tracking-widest text-chrome-mid">{step.number}</p>
                  <div className="border-t border-line-strong pt-6">
                    <h3 className="max-w-[15rem] font-display text-lg font-semibold uppercase leading-tight tracking-[-0.03em]">{step.title}</h3>
                    <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">{step.text}</p>
                  </div>
                </Reveal>
              </motion.article>
            );
          })}
        </div>

        <Reveal className="mt-20 border-y border-border py-10" delay={0.15}>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="font-display text-xl font-semibold uppercase tracking-[-0.03em] sm:text-2xl">Твоя задача — приводить клиентов. <span className="text-muted-foreground">Банк определяет вознаграждение по условиям программы.</span></p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Размер и условия вознаграждения зависят от конкретной партнёрской программы и результатов оформления.</p>
            </div>
            <ReusableButton href="#results" variant="secondary">Посмотреть результаты</ReusableButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
