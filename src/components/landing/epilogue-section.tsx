import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/config/site";
import { Reveal } from "./ui";

const phrases = [
  "Каждое восхождение начинается с первого шага.",
  "Не обязательно видеть весь путь. Достаточно знать, куда двигаться.",
  "Твоя вершина не достигнется сама.",
];

export function EpilogueSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], [35, -30]);

  return (
    <section id="epilogue" ref={ref} className="relative overflow-hidden border-t border-border" aria-label="Мотивационный эпилог">
      <div className="epilogue-landscape absolute inset-0">
        <motion.img
          src={siteConfig.images.path}
          alt="Каменистая тропа, ведущая от подножия к вершине в облаках"
          loading="lazy"
          width={1600}
          height={1200}
          style={{ scale: reduceMotion ? 1 : scale, y: reduceMotion ? 0 : y }}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/45" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--background)_0%,transparent_35%,color-mix(in_oklab,var(--background)_40%,transparent)_100%)]" />
        <div className="fog-layer absolute inset-x-[-20%] bottom-0 h-2/3 motion-reduce:hidden" />
        <div className="fog-layer absolute inset-x-[-20%] top-1/4 h-1/2 opacity-60 [animation-duration:45s] [animation-direction:alternate-reverse] motion-reduce:hidden" />
        <div className="film-grain absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div className="flex min-h-[100svh] flex-col justify-center py-28">
          <Reveal>
            <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-chrome-mid"><span className="font-display text-foreground">09 / 09</span><span className="h-px w-10 bg-chrome-dark" /><span>Эпилог</span></div>
            <h2 className="mt-8 max-w-6xl font-display text-[clamp(2.8rem,7.4vw,8rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.065em] text-foreground">Хватит оставаться<br /><span className="text-chrome">у подножия.</span></h2>
            <p className="mt-8 max-w-xl text-base leading-7 text-chrome-mid sm:text-lg sm:leading-8">Ты уже увидел, как устроена система. Теперь представь, где можешь оказаться, если начнёшь двигаться.</p>
          </Reveal>
        </div>

        {phrases.map((phrase, index) => (
          <div key={phrase} className="flex min-h-[58svh] items-center py-20">
            <Reveal className={index === 1 ? "ml-auto max-w-4xl text-right" : "max-w-4xl"} y={45}>
              <span className="font-display text-[10px] tracking-widest text-chrome-mid">0{index + 1} / 03</span>
              <p className="mt-5 font-display text-[clamp(1.8rem,4.8vw,4.8rem)] font-semibold uppercase leading-[1.04] tracking-[-0.05em] text-foreground">{phrase}</p>
            </Reveal>
          </div>
        ))}

        <div className="flex min-h-[90svh] flex-col items-center justify-center py-24 text-center">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-chrome-mid">Так начинается твоё восхождение</p>
            <div className="mx-auto mt-8 h-16 w-px bg-[linear-gradient(transparent,var(--chrome-highlight))]" />
            <p className="mt-8 font-display text-[clamp(3rem,8vw,8.5rem)] font-extrabold uppercase leading-none tracking-[-0.075em] text-chrome"><span className="neon-underline">Вершина</span></p>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-chrome-mid">Zargarov</p>
            <p className="mt-12 font-display text-xl font-semibold uppercase tracking-[-0.03em] text-foreground sm:text-2xl">Увидимся наверху.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
