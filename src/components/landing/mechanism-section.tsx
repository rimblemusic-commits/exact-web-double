import { motion } from "framer-motion";
import { FileCheck2, Landmark, Link2, UsersRound } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ChapterHeading, ReusableButton, Reveal } from "./ui";

const icons = [FileCheck2, Link2, UsersRound, Landmark];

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

        <div className="relative mt-20 grid gap-12 md:grid-cols-2 lg:mt-28 lg:grid-cols-4 lg:gap-6">
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} className="absolute left-0 right-0 top-[86px] hidden h-px origin-left bg-[linear-gradient(90deg,transparent,var(--chrome-dark),var(--chrome-highlight),var(--chrome-dark),transparent)] lg:block"><span className="pulse-dot motion-reduce:hidden" /></motion.div>
          {siteConfig.mechanism.map((step, index) => {
            const Icon = icons[index] ?? FileCheck2;
            return (
              <motion.article
                key={step.number}
                onViewportEnter={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                viewport={{ amount: 0.55 }}
                className="group relative lg:px-4"
              >
                <Reveal delay={index * 0.12}>
                  <div className="relative mb-10 flex h-44 items-center justify-center">
                    <span className={cn("absolute left-0 top-0 font-display text-7xl font-extrabold tracking-[-0.08em] transition-colors duration-700 lg:-left-2", active === index ? "text-chrome-dark" : "text-surface-2")}>{step.number}</span>
                    <div className={cn("metal-sculpture relative grid h-28 w-28 place-items-center transition-all duration-700", index === 0 && "rounded-[8px] rotate-[-5deg]", index === 1 && "rounded-full rotate-6", index === 2 && "rounded-[40%_60%_52%_48%]", index === 3 && "rounded-[12px] skew-x-[-5deg]", active === index ? "scale-105 brightness-125" : "brightness-75")}>
                      <div className="absolute inset-2 rounded-[inherit] border border-chrome-dark/40" />
                      <Icon className="relative h-11 w-11 stroke-[1.15] text-chrome-highlight" />
                    </div>
                    <span className={cn("absolute bottom-3 h-px w-20 transition-all duration-700", active === index ? "bg-chrome-highlight shadow-[0_0_16px_var(--chrome-dark)]" : "bg-line-strong")} />
                  </div>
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
