import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mentoringDetails } from "@/config/mentoring";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const sectionIds = ["mentor-01", "mentor-02", "mentor-03", "mentor-04", "mentor-05"];

type VisualProps = { active: boolean; still: boolean };

/* 01 — two metal elements joined by a light line */
function CuratorVisual({ active, still }: VisualProps) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="m-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--chrome-highlight)" />
          <stop offset="0.45" stopColor="var(--chrome-dark)" />
          <stop offset="1" stopColor="var(--chrome-mid)" />
        </linearGradient>
      </defs>
      <motion.line x1="110" y1="100" x2="210" y2="100" stroke="var(--chrome-highlight)" strokeWidth="1.2"
        initial={{ pathLength: still ? 1 : 0, opacity: still ? 0.8 : 0 }}
        animate={active ? { pathLength: 1, opacity: 0.9 } : {}}
        transition={{ duration: 1.2, delay: 0.7, ease }} />
      {[{ x: 80, from: -40 }, { x: 240, from: 40 }].map((c) => (
        <motion.g key={c.x} initial={{ x: still ? 0 : c.from }} animate={active ? { x: 0 } : {}} transition={{ duration: 1.4, ease }}>
          <circle cx={c.x} cy="100" r="34" fill="url(#m-metal)" opacity="0.9" />
          <circle cx={c.x} cy="100" r="34" fill="none" stroke="var(--chrome-highlight)" strokeOpacity="0.35" />
          <circle cx={c.x} cy="100" r="18" fill="var(--background)" stroke="var(--chrome-dark)" />
        </motion.g>
      ))}
    </svg>
  );
}

/* 02 — network of nodes with a travelling pulse */
const nodes = [[60, 60], [160, 40], [260, 70], [100, 150], [220, 150], [160, 100]] as const;
const edges = [[0, 1], [1, 2], [0, 5], [2, 5], [3, 5], [4, 5], [3, 4], [1, 5]] as const;
function NetworkVisual({ active, still }: VisualProps) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      {edges.map(([a, b], i) => {
        const d = `M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`;
        return (
          <g key={i}>
            <path d={d} stroke="var(--line-strong)" strokeWidth="1" />
            {!still && active && (
              <motion.path d={d} stroke="var(--chrome-highlight)" strokeWidth="1.4" strokeLinecap="round"
                initial={{ pathLength: 0.15, pathOffset: 0, opacity: 0 }}
                animate={{ pathOffset: [0, 0.85], opacity: [0, 0.9, 0] }}
                transition={{ duration: 2.4, delay: i * 0.45, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" }} />
            )}
          </g>
        );
      })}
      {nodes.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={i === 5 ? 9 : 6} fill="var(--chrome-mid)" stroke="var(--chrome-highlight)" strokeOpacity="0.5"
          initial={{ opacity: 0.45 }}
          animate={active && !still ? { opacity: [0.45, 1, 0.45] } : { opacity: 0.8 }}
          transition={{ duration: 1.6, delay: i * 0.5, repeat: still ? 0 : Infinity, repeatDelay: 2 }} />
      ))}
    </svg>
  );
}

/* 03 — directions converging on a central point */
const rays = [[20, 20], [20, 100], [20, 180], [300, 20], [300, 100], [300, 180], [160, 0], [160, 200]] as const;
function ConvergeVisual({ active, still }: VisualProps) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      {rays.map(([x, y], i) => (
        <motion.line key={i} x1={x} y1={y} x2="160" y2="100" stroke="var(--chrome-mid)" strokeWidth="1"
          className="transition-[stroke-opacity] duration-500 [stroke-opacity:0.45] group-hover:[stroke-opacity:1]"
          initial={{ pathLength: still ? 1 : 0 }} animate={active ? { pathLength: 1 } : {}}
          transition={{ duration: 1.3, delay: i * 0.12, ease }} />
      ))}
      <motion.circle cx="160" cy="100" r="30" fill="var(--chrome-highlight)" opacity="0.08"
        animate={active && !still ? { r: [26, 36, 26] } : {}} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      <motion.circle cx="160" cy="100" r="7" fill="var(--chrome-highlight)"
        initial={{ opacity: still ? 1 : 0 }} animate={active ? { opacity: 1 } : {}} transition={{ delay: 1.2, duration: 0.8 }} />
    </svg>
  );
}

/* 04 — slow ring mechanism */
function MechanismVisual({ active, still }: VisualProps) {
  const spin = (deg: number, dur: number) =>
    active && !still ? { animate: { rotate: deg }, transition: { duration: dur, repeat: Infinity, ease: "linear" as const } } : {};
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
      <motion.g style={{ originX: "130px", originY: "100px" }} {...spin(360, 40)}>
        <circle cx="130" cy="100" r="62" fill="none" stroke="var(--chrome-dark)" strokeWidth="10" strokeDasharray="6 8" />
        <circle cx="130" cy="100" r="50" fill="none" stroke="var(--chrome-mid)" strokeOpacity="0.5" />
      </motion.g>
      <motion.g style={{ originX: "130px", originY: "100px" }} {...spin(-360, 26)}>
        <circle cx="130" cy="100" r="34" fill="none" stroke="var(--chrome-highlight)" strokeOpacity="0.6" strokeDasharray="40 14" />
      </motion.g>
      <motion.g style={{ originX: "225px", originY: "70px" }} {...spin(-360, 30)}>
        <circle cx="225" cy="70" r="30" fill="none" stroke="var(--chrome-dark)" strokeWidth="8" strokeDasharray="5 6" />
      </motion.g>
      <motion.g style={{ originX: "235px", originY: "150px" }} {...spin(360, 22)}>
        <rect x="217" y="132" width="36" height="36" fill="none" stroke="var(--chrome-mid)" strokeOpacity="0.6" />
      </motion.g>
      <circle cx="130" cy="100" r="8" fill="var(--chrome-highlight)" />
    </svg>
  );
}

const visuals = [CuratorVisual, NetworkVisual, ConvergeVisual, MechanismVisual];
const layouts = [
  "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
  "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:[&>*:first-child]:order-2",
  "lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]",
  "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:[&>*:first-child]:order-2",
];

function Benefit({ index, root, still }: { index: number; root: RefObject<HTMLDivElement | null>; still: boolean }) {
  const benefit = mentoringDetails.benefits[index]!;
  const Visual = visuals[index]!;
  const [active, setActive] = useState(still);
  return (
    <motion.section
      id={sectionIds[index]}
      data-mentor-section={index}
      aria-labelledby={`${sectionIds[index]}-t`}
      className={cn("group grid scroll-mt-24 items-center gap-8 border-b border-line-strong py-14 sm:py-20 lg:gap-14", layouts[index])}
      initial={still ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => setActive(true)}
      viewport={{ root, once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line-strong bg-[radial-gradient(ellipse_at_center,var(--surface-2),var(--background)_72%)] transition-[border-color,box-shadow] duration-500 group-hover:border-chrome-dark group-hover:shadow-[0_30px_80px_-40px_var(--chrome-mid)]">
        <Visual active={active} still={still} />
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-chrome-highlight/10 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" />
        <span className="absolute left-5 top-4 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome-dark">{benefit.number} / 05</span>
      </div>
      <div className="min-w-0">
        <p className="font-display text-6xl font-bold tracking-[-0.07em] text-surface-2 transition-colors duration-500 group-hover:text-chrome-dark sm:text-7xl">{benefit.number}</p>
        <h3 id={`${sectionIds[index]}-t`} className="mt-4 font-display text-xl font-semibold uppercase leading-[1.2] tracking-[-0.035em] text-foreground sm:text-3xl">
          {benefit.title}
        </h3>
        <ul className="mt-6 space-y-3">
          {benefit.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-6 text-chrome-mid sm:text-base sm:leading-7">
              <Check className="mt-1.5 h-3.5 w-3.5 shrink-0 text-chrome-dark" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 border-l border-chrome-dark pl-5 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{benefit.summary}</p>
      </div>
    </motion.section>
  );
}

/* 05 — "Порог результата" */
function GuaranteeScene({ root, still }: { root: RefObject<HTMLDivElement | null>; still: boolean }) {
  const g = mentoringDetails.guarantee;
  const [termsOpen, setTermsOpen] = useState(false);
  const [on, setOn] = useState(still);
  const digits = "100 000 ₽".split("");
  const show = (delay: number, extra: object = {}) => ({
    initial: still ? false : { opacity: 0, ...extra },
    animate: on ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : undefined,
    transition: { duration: 1, delay, ease },
  });

  return (
    <motion.section
      id={sectionIds[4]}
      data-mentor-section={4}
      aria-labelledby="mentoring-guarantee"
      className="scroll-mt-24 py-14 sm:py-20"
      onViewportEnter={() => setOn(true)}
      viewport={{ root, once: true, amount: 0.35 }}
    >
      <div className="relative overflow-hidden rounded-lg border border-line-strong bg-background px-5 pb-10 pt-14 sm:px-12 sm:pb-14 sm:pt-20">
        {/* stage 1: space and monument */}
        <motion.div className="pointer-events-none absolute inset-0" {...show(0, { scale: 1.12 })}>
          <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
            <defs>
              <linearGradient id="g-face" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--surface-2)" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <radialGradient id="g-glow" cx="0.5" cy="0.45" r="0.5">
                <stop offset="0" stopColor="var(--chrome-highlight)" stopOpacity="0.1" />
                <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="800" height="500" fill="url(#g-glow)" />
            <path d="M160 500 L300 90 L400 60 L500 90 L640 500 Z" fill="url(#g-face)" opacity="0.7" />
            <path d="M250 500 L330 150 L470 150 L550 500 Z" fill="var(--background)" opacity="0.85" />
            <path d="M160 500 L300 90 L400 60 L500 90 L640 500" fill="none" stroke="var(--chrome-dark)" strokeOpacity="0.6" />
            <path d="M250 500 L330 150 L470 150 L550 500" fill="none" stroke="var(--chrome-dark)" strokeOpacity="0.4" />
            {/* stage 2: red light impulse along the edges */}
            <motion.path d="M160 500 L300 90 L400 60 L500 90 L640 500" fill="none" stroke="var(--signal)" strokeWidth="1.6"
              style={{ filter: "drop-shadow(0 0 6px var(--signal))" }}
              initial={{ pathLength: still ? 1 : 0, opacity: still ? 0.6 : 0 }}
              animate={on ? { pathLength: 1, opacity: 0.75 } : {}}
              transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }} />
            <motion.path d="M250 500 L330 150 L470 150 L550 500" fill="none" stroke="var(--signal)" strokeWidth="1" strokeOpacity="0.5"
              initial={{ pathLength: still ? 1 : 0 }} animate={on ? { pathLength: 1 } : {}}
              transition={{ duration: 2, delay: 1.2, ease: "easeInOut" }} />
          </svg>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,var(--background)_95%)]" />
        </motion.div>

        <div className="relative text-center">
          <motion.p className="text-guarantee font-display text-xs font-bold uppercase tracking-[0.4em] sm:text-sm" {...show(1.8, { y: 10 })}>
            {g.number} / {g.label}
          </motion.p>

          {/* stage 3: amount assembled from segments, then one sheen */}
          <p aria-label="100 000 ₽" className="mt-6 whitespace-nowrap font-display text-[clamp(2.6rem,12vw,9.5rem)] font-extrabold leading-none tracking-[-0.07em]">
            {digits.map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="sheen-text inline-block"
                style={{ minWidth: ch === " " ? "0.25em" : undefined }}
                initial={still ? false : { opacity: 0, y: i % 2 ? 40 : -40, filter: "blur(12px)" }}
                animate={on ? { opacity: 1, y: 0, filter: "blur(0px)", backgroundPosition: ["100% 0", "100% 0", "0% 0"] } : undefined}
                transition={{
                  duration: 0.9, delay: 2.3 + i * 0.07, ease,
                  backgroundPosition: { duration: 1.6, delay: 3.4, times: [0, 0.01, 1], ease: "easeInOut" },
                }}
              >
                {ch === " " ? "\u00a0" : ch}
              </motion.span>
            ))}
          </p>
          <motion.div className="mx-auto mt-6 h-px max-w-md brand-line" initial={still ? false : { scaleX: 0 }} animate={on ? { scaleX: 1 } : undefined} transition={{ duration: 1.2, delay: 3.6, ease }} />

          {/* stage 4 */}
          <motion.h3 id="mentoring-guarantee" className="mx-auto mt-10 max-w-3xl text-balance font-display text-lg font-bold uppercase leading-[1.25] tracking-[-0.03em] text-foreground sm:text-3xl" {...show(4, { y: 18 })}>
            {g.title}
          </motion.h3>
          <motion.p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-chrome-mid sm:text-base" {...show(4.3, { y: 18 })}>
            {g.explanation}
          </motion.p>
        </div>

        <div className="relative mx-auto mt-12 max-w-3xl border-t border-line-strong pt-6">
          <button
            type="button"
            aria-expanded={termsOpen}
            aria-controls="guarantee-terms"
            onClick={() => setTermsOpen((open) => !open)}
            className="flex min-h-11 w-full items-center justify-between gap-4 text-left font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-chrome-mid transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Подробные условия гарантии</span>
            <ChevronDown className={cn("h-5 w-5 shrink-0 transition-transform duration-300", termsOpen && "rotate-180")} />
          </button>
          <div id="guarantee-terms" hidden={!termsOpen} className="pt-5">
            <p className="text-sm leading-6 text-chrome-mid">{g.termsNote}</p>
            <p className="mt-5 text-sm font-semibold text-foreground">Перед оформлением необходимо зафиксировать:</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {g.termsToConfirm.map((term) => (
                <li key={term} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-3 h-px w-4 shrink-0 bg-chrome-dark" />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function Presentation() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset["mentorSection"]));
      },
      { root, rootMargin: "-45% 0px -50% 0px" },
    );
    root.querySelectorAll("[data-mentor-section]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const go = (i: number) => {
    const root = scrollRef.current;
    const el = root?.querySelector<HTMLElement>(`#${sectionIds[i]}`);
    if (root && el) root.scrollTo({ top: el.offsetTop - 70, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div ref={scrollRef} className="relative h-full overflow-y-auto overscroll-contain">
      <nav aria-label="Разделы наставничества" className="sticky top-0 z-20 border-b border-line-strong bg-background/85 backdrop-blur-md">
        <ol className="flex gap-1 overflow-x-auto px-4 py-3 pr-14 sm:px-10 lg:px-16">
          {mentoringDetails.navLabels.map((label, i) => (
            <li key={label} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={current === i ? "step" : undefined}
                className={cn(
                  "relative min-h-9 rounded-full px-3 font-display text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  current === i ? "text-foreground" : "text-chrome-dark hover:text-chrome-mid",
                  i === 4 && current !== i && "text-signal/80",
                )}
              >
                {current === i && <motion.span layoutId="mentor-nav" className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-surface-2" transition={{ duration: 0.4, ease }} />}
                0{i + 1} · {label}
              </button>
            </li>
          ))}
        </ol>
        <motion.div className="h-px origin-left bg-chrome-mid" style={{ scaleX: progress }} />
      </nav>

      <header className="relative overflow-hidden border-b border-line-strong px-6 pb-14 pt-14 sm:px-10 sm:pb-20 sm:pt-20 lg:px-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--surface-2),transparent_62%)] opacity-70" />
        <DialogHeader className="@container relative text-left">
          <motion.p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome-dark" initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            02 / Тариф
          </motion.p>
          <DialogTitle asChild>
            <motion.h2 className="text-chrome mt-5 whitespace-nowrap font-display text-[7.4cqi] font-extrabold uppercase leading-[0.95] tracking-[-0.06em]"
              initial={still ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25, ease }}>
              {mentoringDetails.eyebrow}
            </motion.h2>
          </DialogTitle>
          <DialogDescription asChild>
            <motion.p className="mt-6 max-w-3xl font-display text-lg font-semibold uppercase leading-[1.3] tracking-[-0.03em] text-foreground sm:text-2xl"
              initial={still ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.45, ease }}>
              «{mentoringDetails.lead}»
            </motion.p>
          </DialogDescription>
          <p className="mt-5 max-w-2xl text-base leading-7 text-chrome-mid">{mentoringDetails.subtitle}</p>
        </DialogHeader>
        <ol className="relative mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line-strong bg-line-strong sm:grid-cols-5">
          {mentoringDetails.navLabels.map((label, i) => (
            <motion.li key={label} className={cn(i === 4 && "col-span-2 sm:col-span-1")}
              initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 + i * 0.08, ease }}>
              <button type="button" onClick={() => go(i)} className="group flex h-full w-full flex-col gap-6 bg-background p-4 text-left transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5">
                <span className={cn("font-display text-[10px] font-semibold tracking-[0.2em]", i === 4 ? "text-guarantee" : "text-chrome-dark")}>0{i + 1}</span>
                <span className="font-display text-xs font-semibold uppercase tracking-[0.04em] text-chrome-mid group-hover:text-foreground">{label}</span>
              </button>
            </motion.li>
          ))}
        </ol>
      </header>

      <div className="px-6 sm:px-10 lg:px-16">
        {[0, 1, 2, 3].map((i) => <Benefit key={i} index={i} root={scrollRef} still={still} />)}
        <GuaranteeScene root={scrollRef} still={still} />
      </div>

      <motion.footer className="border-t border-line-strong px-6 py-16 text-center sm:px-10 sm:py-24 lg:px-16"
        initial={still ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ root: scrollRef, once: true, amount: 0.4 }} transition={{ duration: 0.9, ease }}>
        <p className="mx-auto max-w-4xl text-balance font-display text-xl font-bold uppercase leading-[1.25] tracking-[-0.035em] text-foreground sm:text-4xl">
          {mentoringDetails.finale}
        </p>
        <a href={siteConfig.telegramUrl} target="_blank" rel="noopener noreferrer"
          className="metal-cta mt-10 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full px-10 font-display text-sm font-bold uppercase tracking-[0.12em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto sm:min-w-96">
          <span className="relative">{mentoringDetails.cta}</span>
          <ArrowUpRight className="relative h-5 w-5" />
        </a>
      </motion.footer>
    </div>
  );
}

export function MentoringDetails() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group mt-7 inline-flex min-h-11 w-full items-center justify-between border-y border-line-strong py-3 text-left font-display text-[10px] font-bold uppercase tracking-[0.1em] text-chrome-mid transition-colors hover:border-chrome-dark hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Подробнее о наставничестве</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </DialogTrigger>
      <DialogContent className="block h-[96dvh] w-[calc(100%-1rem)] max-w-7xl overflow-hidden rounded-lg border-line-strong bg-background p-0 shadow-[0_40px_160px_-30px_var(--chrome-dark)] duration-500 data-[state=open]:zoom-in-90 sm:w-[calc(100%-2rem)] [&>button]:z-30">
        <Presentation />
      </DialogContent>
    </Dialog>
  );
}
