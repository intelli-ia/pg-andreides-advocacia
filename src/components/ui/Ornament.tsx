"use client";

import { motion } from "framer-motion";

/**
 * Filete clássico com o hexágono da logo no meio; as linhas se desenham ao entrar na tela.
 */
export default function Ornament({ center = false, className = "" }: { center?: boolean; className?: string }) {
  const line = (origin: string, width: string) => (
    <motion.span
      data-reveal
      variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
      transition={{ duration: 1.3, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`h-px bg-gold ${width} ${origin}`}
    />
  );
  return (
    <motion.span
      aria-hidden
      initial="off"
      whileInView="on"
      viewport={{ once: true, margin: "-30px" }}
      className={`flex items-center gap-3 ${center ? "justify-center" : ""} ${className}`}
    >
      {line("origin-right", center ? "w-16 sm:w-24" : "w-10")}
      <svg viewBox="0 0 20 24" className="h-4 w-[0.85rem] shrink-0 text-gold" fill="none" stroke="currentColor">
        <path d="M10 1 19 7v10l-9 6-9-6V7z" strokeWidth="1.4" />
        <path d="M10 7.5 14 10v4l-4 2.5L6 14v-4z" fill="currentColor" stroke="none" />
      </svg>
      {line("origin-left", "w-16 sm:w-24")}
    </motion.span>
  );
}
