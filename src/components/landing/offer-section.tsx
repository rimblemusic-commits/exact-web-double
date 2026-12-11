import { AnimatePresence, motion } from "framer-motion";
import { LockKeyhole } from "lucide-react";
import { siteConfig, type ChapterId } from "@/config/site";
import { tiers } from "@/config/pricing";
import { ReusableButton, Reveal } from "./ui";
import threshold from "@/assets/vershina-threshold.jpg.asset.json";

export function OfferSection({ unlocked, nextChapterId }: { unlocked: boolean; nextChapterId: ChapterId }) {
  const mentoring = tiers[1];

  return (
    <section id="decision" className="relative min-h-[100svh] overflow-hidden border-t border-border py-28 sm:py-36">
      <div className="absolute inset-0">
        <motion.img
          src={threshold.url}
          alt="Металлический портал финальной главы"
          loading="lazy"
          width={1600}
          height={1200}
          initial={{ opacity: 0.2, scale: 1.1 }}
          whileInView={{ opacity: 0.62, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="h-full w-full object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_84%,transparent)_42%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--background)_0%,transparent_45%,color-mix(in_oklab,var(--background)_60%,transparent)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="font-display text-foreground">08 / 09</span><span className="h-px w-10 bg-line-strong" /><span>Финальный оффер</span>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {unlocked && mentoring ? (
            <motion.div key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
              <Reveal delay={0.1}>
                <h2 className="mt-8 max-w-5xl font-display text-[clamp(2.2rem,5.6vw,5.8rem)] font-bold uppercase leading-[0.98] tracking-[-0.055em]">Ты уже увидел возможность.<br /><span className="text-chrome">Теперь решение за тобой.</span></h2>
                <p className="mt-7 max-w-xl text-base leading-7 text-chrome-mid">Ты прошёл всю презентацию и познакомился с системой. Теперь можешь сделать следующий шаг на специальных условиях.</p>
              </Reveal>

              <Reveal delay={0.22} className="mx-auto mt-14 max-w-3xl">
                <div className="metal-panel rounded-lg border border-chrome-dark p-6 text-center shadow-[0_35px_100px_-45px_var(--chrome-dark)] sm:p-10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Специальное предложение</p>
                  <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-[-0.03em]">Наставничество</h3>
                  <p className="text-chrome mt-6 font-display text-[clamp(2.6rem,8vw,6.5rem)] font-extrabold leading-none tracking-[-0.06em] drop-shadow-[0_0_28px_color-mix(in_oklab,var(--chrome-highlight)_22%,transparent)]">3 000 ₽<span className="mt-2 block text-[0.32em] tracking-[0.04em]">/ месяц</span></p>
                  <p className="text-guarantee mt-8 font-display text-sm font-bold uppercase tracking-[0.26em]">Гарантия</p>
                  <p className="mt-5 text-sm text-chrome-mid">Или 55 000 ₽ — единоразовая оплата</p>
                  <ReusableButton href={siteConfig.telegramUrl} external className="mt-8 w-full sm:min-w-80 sm:w-auto">Забрать своё место</ReusableButton>
                  <p className="mt-5 text-xs leading-5 text-muted-foreground">Переход в Telegram для обсуждения участия и условий наставничества.</p>
                </div>
              </Reveal>
            </motion.div>
          ) : (
            <motion.div key="locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-16 max-w-2xl">
              <LockKeyhole className="h-8 w-8 stroke-[1.2] text-chrome-dark" />
              <h2 className="mt-7 font-display text-[clamp(2rem,4.5vw,4.5rem)] font-bold uppercase leading-[1.02] tracking-[-0.05em]">Финальная глава<br /><span className="text-muted-foreground">ждёт в конце пути.</span></h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">Познакомься с предыдущими главами, чтобы открыть предложение. Пройденные этапы сохранятся при обновлении страницы.</p>
              <ReusableButton href={`#${nextChapterId}`} variant="secondary" className="mt-8">Продолжить презентацию</ReusableButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
