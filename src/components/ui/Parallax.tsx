"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Imagem de fundo que se desloca um pouco mais devagar que a página.
 * Ocupa o pai, que precisa ser `relative` e `overflow-hidden`.
 */
export default function Parallax({ src, className = "", preload = false }: { src: string; className?: string; preload?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -inset-y-[8%]">
        <Image src={src} alt="" fill preload={preload} sizes="100vw" className={`object-cover ${className}`} />
      </motion.div>
    </div>
  );
}
