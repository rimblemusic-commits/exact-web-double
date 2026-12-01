import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig, type ChapterId } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header({ activeChapter }: { activeChapter: ChapterId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = siteConfig.navigation.find((item) => item.id === activeChapter) ?? siteConfig.navigation[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-40 border-b transition-all duration-500", scrolled ? "border-border bg-background/85 backdrop-blur-xl" : "border-transparent bg-transparent")}>
        <div className="mx-auto grid h-[76px] max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 lg:flex lg:justify-between">
          <a href="#gates" className="group flex min-w-0 items-center gap-3" aria-label="ВЕРШИНА — к началу">
            <span className="relative inline-block min-w-0 pb-1.5"><span className="block truncate font-display text-xl font-extrabold uppercase tracking-[-0.08em] text-foreground sm:text-2xl">Вершина</span><span aria-hidden className="brand-line absolute bottom-0 left-0 h-[2px] w-[70%]" /></span>
            <span className="hidden h-5 w-px bg-line-strong sm:block" />
            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">Zargarov</span>
          </a>

          <nav className="hidden items-center gap-5 xl:flex" aria-label="Основные главы">
            {siteConfig.navigation.slice(0, 6).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn("whitespace-nowrap text-[11px] font-medium transition-colors hover:text-foreground", activeChapter === item.id ? "text-foreground" : "text-muted-foreground")}
              >
                <span className="mr-1.5 text-[9px] text-chrome-dark">{item.number}</span>{item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-2 border-r border-line-strong pr-4 md:flex">
              <span className="font-display text-[10px] text-foreground">{current?.number}</span>
              <span className="text-[10px] text-muted-foreground">/ 09</span>
            </div>
            <a href={siteConfig.telegramUrl} target="_blank" rel="noreferrer" className="hidden min-h-10 items-center rounded-sm bg-primary px-5 font-display text-[10px] font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-chrome-highlight sm:inline-flex">
              Вступить
            </a>
            <button type="button" onClick={() => setMenuOpen(true)} className="grid h-10 w-10 place-items-center rounded-sm border border-line-strong text-foreground xl:hidden" aria-label="Открыть навигацию">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div className="fixed inset-0 z-50 bg-background/98 backdrop-blur-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex h-[76px] items-center justify-between border-b border-border px-5 sm:px-8">
              <span className="font-display text-xl font-extrabold uppercase tracking-[-0.06em]">Вершина</span>
              <button type="button" onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-sm border border-line-strong" aria-label="Закрыть навигацию">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mx-auto flex h-[calc(100dvh-76px)] max-w-3xl flex-col justify-center px-6 py-8" aria-label="Все главы">
              {siteConfig.navigation.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                  className="group flex items-baseline gap-5 border-b border-border py-3.5"
                >
                  <span className="font-display text-[10px] text-muted-foreground">{item.number}</span>
                  <span className={cn("font-display text-[clamp(1.35rem,5vw,2.5rem)] font-semibold uppercase tracking-[-0.04em] transition-colors", activeChapter === item.id ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{item.label}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function ChapterRail({ activeChapter }: { activeChapter: ChapterId }) {
  return (
    <nav className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 2xl:flex" aria-label="Быстрый переход по главам">
      {siteConfig.navigation.map((item) => (
        <a key={item.id} href={`#${item.id}`} className="group flex items-center gap-3" aria-label={`${item.number}. ${item.label}`} aria-current={activeChapter === item.id ? "step" : undefined}>
          <span className={cn("text-[9px] uppercase tracking-wider transition-all", activeChapter === item.id ? "text-foreground" : "text-transparent group-hover:text-muted-foreground")}>{item.label}</span>
          <span className={cn("h-px transition-all duration-500", activeChapter === item.id ? "w-8 bg-chrome-highlight" : "w-3 bg-line-strong group-hover:w-5 group-hover:bg-chrome-dark")} />
        </a>
      ))}
    </nav>
  );
}
