import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import assembly from "@/assets/vershina-assembly.jpg.asset.json";

/** Scroll-linked camera, with no scroll interception or continuous render loop. */
export function CinematicScene({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.13]);
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return <div ref={ref} className={`cinematic-scene ${className}`}>
    <motion.img src={src} alt={alt} loading="lazy" width={1792} height={1008} style={{ scale: still ? 1 : scale, y: still ? 0 : y }} className="h-full w-full object-cover" />
    <div className="scene-vignette absolute inset-0" />
  </div>;
}

export function AssemblyScene() {
  const still = useReducedMotion();
  return <div className="assembly-scene" aria-label="Четыре элемента собираются в единый механизм">
    {[0, 1, 2, 3].map(i => <motion.div key={i} className="assembly-slice"
      initial={still ? false : { opacity: 0, x: (i - 1.5) * 35, scale: 0.92 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.4, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}>
      <img src={assembly.url} alt="" loading="lazy" width={1792} height={1008} style={{ left: `${-i * 100}%` }} />
    </motion.div>)}
    <div className="assembly-filament" aria-hidden />
  </div>;
}