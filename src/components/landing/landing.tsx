import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig } from "@/config/site";
import { usePresentationProgress } from "@/hooks/use-presentation-progress";
import { CalculatorSection } from "./calculator-section";
import { CommunitySection } from "./community-section";
import { EpilogueSection } from "./epilogue-section";
import { ChapterRail, Header } from "./header";
import { HeroSection } from "./hero-section";
import { OffersCalculatorSection } from "./offers-calculator-section";
import { MechanismSection } from "./mechanism-section";
import { OfferSection } from "./offer-section";
import { PricingSection } from "./pricing-section";
import { ResultsSection } from "./results-section";
import { SystemSection } from "./system-section";
import { ValueSection } from "./value-section";
import { ChapterTransition } from "./ui";

export function Landing() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });
  const { activeChapter, unlocked, nextChapterId } = usePresentationProgress();
  const showFloating = !["gates", "decision", "epilogue"].includes(activeChapter);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-chrome-highlight" />
      <Header activeChapter={activeChapter} />
      <ChapterRail activeChapter={activeChapter} />
      <main>
        <HeroSection />
        <ChapterTransition />
        <MechanismSection />
        <ChapterTransition />
        <ResultsSection />
        <ChapterTransition />
        <SystemSection />
        <ChapterTransition />
        <CommunitySection />
        <ChapterTransition />
        <PricingSection />
        <ChapterTransition />
        <CalculatorSection />
        <OffersCalculatorSection />
        <ChapterTransition />
        <ValueSection />
        <ChapterTransition />
        <OfferSection unlocked={unlocked} nextChapterId={nextChapterId} />
        <EpilogueSection />
      </main>
      <SiteFooter />

      <AnimatePresence>
        {showFloating ? (
          <motion.a
            href={siteConfig.telegramUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-5 right-5 z-30 inline-flex min-h-12 items-center gap-3 rounded-sm bg-primary px-5 font-display text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-[0_14px_40px_color-mix(in_oklab,var(--background)_75%,transparent)] transition hover:bg-chrome-highlight"
          >
            Вступить <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
