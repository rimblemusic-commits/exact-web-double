import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  y = 34,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ChapterHeading({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("relative", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <div className={cn("mb-6 flex items-center gap-4", align === "center" && "justify-center")}>
          <span className="font-display text-xs font-semibold tracking-[0.18em] text-foreground">{number} / 09</span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="max-w-5xl text-balance font-display chapter-title text-[clamp(2rem,4.8vw,4.9rem)] font-bold uppercase leading-[1.02] tracking-[-0.045em] text-foreground">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p className={cn("mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8", align === "center" && "mx-auto")}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function ReusableButton({
  href,
  children,
  variant = "primary",
  external = false,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-6 py-3 text-center font-display text-[11px] font-bold uppercase tracking-[0.08em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        variant === "primary" && "metal-cta hover:shadow-[0_24px_60px_-20px_var(--chrome-mid)] active:scale-[0.98]",
        variant === "secondary" && "border border-line-strong bg-background/20 text-foreground backdrop-blur-sm hover:border-chrome-mid hover:bg-surface/60",
        variant === "ghost" && "text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
      <ArrowUpRight className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function ScrollCue({ label = "Продолжить путь" }: { label?: string }) {
  return (
    <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
      <span>{label}</span>
      <span className="relative h-px w-16 overflow-hidden bg-line-strong">
        <motion.span
          className="absolute inset-y-0 left-0 w-1/2 bg-chrome-highlight"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </div>
  );
}

export function ChapterTransition() {
  return (
    <div aria-hidden className="relative mx-auto flex chapter-crossing h-32 max-w-[1500px] items-center px-5 sm:px-8 lg:px-14">
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-center bg-[linear-gradient(90deg,transparent,var(--line-strong)_20%,var(--chrome-mid)_50%,var(--line-strong)_80%,transparent)]"
      />
      <span className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 border border-chrome-mid bg-background" />
    </div>
  );
}
