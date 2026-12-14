"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * A imagem é descoberta de baixo para cima, como uma cortina, enquanto assenta o zoom.
 * Quem observa a tela é o elemento de fora: um elemento totalmente recortado não é "visto".
 */
export default function ImageReveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial="off" whileInView="on" viewport={{ once: true, margin: "-60px" }} className={`overflow-hidden ${className}`}>
      <motion.div
        data-reveal
        variants={{ off: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 }, on: { clipPath: "inset(0% 0% 0% 0%)", scale: 1 } }}
        transition={{ duration: 1.35, delay, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
