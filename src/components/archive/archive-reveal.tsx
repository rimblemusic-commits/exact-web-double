import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
export function ArchiveReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduced ? undefined : { y: [12, 0] }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
