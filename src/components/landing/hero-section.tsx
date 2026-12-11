import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/config/site";
import { ReusableButton, ScrollCue } from "./ui";

const benefits = ["Без стартовых вложений", "Работа с телефона", "От 2 часов в день"];

export function HeroSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mountainY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section id="gates" ref={ref} className="hero-cinema relative flex items-center overflow-hidden pb-24 pt-32" aria-labelledby="hero-title">
      <motion.div className="absolute inset-0" style={{ y: reduceMotion ? 0 : mountainY }}>
        <img
          src={siteConfig.images.mountain}
          alt="Монументальная вершина из чёрного хрома"
          width={1600}
          height={1200}
          fetchPriority="high"
          className="slow-drift hero-mountain h-full w-full object-cover opacity-90 motion-reduce:animate-none"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_88%,transparent)_35%,transparent_72%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--background)_0%,transparent_32%)]" />
      <div className="absolute inset-0 bg-background/30 md:bg-transparent" />
      <div className="light-sweep absolute inset-y-0 left-0 w-1/2 motion-reduce:hidden" />
      <div className="pointer-events-none absolute right-[8%] top-[18%] h-[50vh] w-[40vw] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--chrome-highlight)_9%,transparent),transparent_65%)] blur-2xl" />
      <div className="fog-layer hero-fog absolute inset-x-0 bottom-0 h-1/3 motion-reduce:hidden" />
      <div className="hero-horizon absolute inset-x-0 bottom-[15%]" />
      <div className="film-grain absolute inset-0" />

      <motion.div style={{ y: reduceMotion ? 0 : copyY }} className="hero-copy relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome-mid sm:text-xs">
          <span>Zargarov presents</span><span className="h-px w-8 bg-line-strong" /><span>Арбитраж на РКО</span>
        </motion.div>

        <h1 id="hero-title" className="font-display font-extrabold uppercase leading-[0.92] tracking-[-0.065em]">
          <motion.span initial={reduceMotion ? false : { opacity: 0, filter: "blur(12px)", letterSpacing: "0.06em" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "-0.065em", scale: 1, clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }} className="block text-[clamp(2rem,4.8vw,5.1rem)] text-foreground">
            Арбитраж —
          </motion.span>
          <motion.span initial={reduceMotion ? false : { opacity: 0, filter: "blur(18px)", scale: 1.07 }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "-0.065em", scale: 1, clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }} className="text-chrome block hero-word text-[clamp(2.65rem,10.6vw,11rem)]">
            <span className="neon-underline">Вершина</span>
          </motion.span>
          <motion.span initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 100% 0 0)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "-0.065em", scale: 1, clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.9, delay: 0.34, ease: [0.22, 1, 0.36, 1] }} className="mt-3 block max-w-5xl text-[clamp(1.8rem,4.4vw,4.7rem)] text-foreground">
            денежного потока
          </motion.span>
        </h1>

        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.48 }} className="mt-8 max-w-lg">
          <p className="text-base leading-7 text-chrome-mid sm:text-lg sm:leading-8">
            Только то, что работает. Только то, что приносит прибыль.<br className="hidden sm:block" /> Освой официальную модель арбитража на РКО — без стартовых вложений, с телефона.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[440px]:flex-row">
            <ReusableButton href={siteConfig.telegramUrl} external className="min-[440px]:min-w-48">ВСТУПИТЬ</ReusableButton>
            <ReusableButton href="#mechanism" variant="secondary" className="min-[440px]:min-w-48">Как это работает</ReusableButton>
          </div>
        </motion.div>

        <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.72 }} className="mt-12 grid max-w-3xl grid-cols-1 gap-4 min-[520px]:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={benefit} className="flex items-center gap-3 border-l border-line-strong pl-4 text-[10px] font-semibold uppercase leading-4 tracking-[0.08em] text-chrome-mid">
              <span className="text-chrome-dark">0{index + 1}</span><span>{benefit}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"><ScrollCue label="Пролистай, чтобы узнать систему" /></div>
    </section>
  );
}
