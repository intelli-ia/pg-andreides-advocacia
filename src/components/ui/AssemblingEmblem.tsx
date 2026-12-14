"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import Emblem from "@/components/ui/Emblem";

/**
 * O brasão se monta conforme a rolagem: hexágono, ramos de louro (de baixo para cima),
 * espada com a balança, lâmina e, por fim, um brilho dourado.
 * As coordenadas são as do viewBox de public/marca/emblema.svg.
 */
const VIEW = { x: 240, y: -4, width: 920, height: 1228 };
const SRC = "/marca/emblema-ouro.svg";
const HEXAGON = "707,262 958,444 958,796 707,942 457,796 457,444";
/** arcos que acompanham os louros, partindo da base */
const LEFT = "M707 1020 A420 420 0 0 1 563 205";
const RIGHT = "M707 1020 A420 420 0 0 0 851 205";
/** partes que se movem separadas do resto */
const TOP = { x: 540, y: -10, width: 334, height: 283 };
const BLADE = { x: 640, y: 1008, width: 134, height: 222 };

export default function AssemblingEmblem({
  className = "",
  until = 0.48,
}: {
  className?: string;
  /** altura da tela (0 = topo, 1 = base) em que o centro do brasão está quando a montagem termina */
  until?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const id = useId().replace(/:/g, "");

  useEffect(() => setMounted(true), []);

  // começa quando o brasão aparece embaixo e termina quando o centro dele chega à altura `until`
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", `center ${until}`] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.0005 });

  const hexScale = useTransform(p, [0, 0.3], [0.55, 1]);
  const hexOpacity = useTransform(p, [0, 0.25], [0, 1]);
  const laurel = useTransform(p, [0.16, 0.74], [0, 1]);
  const laurelOpacity = useTransform(p, [0.15, 0.17], [0, 1]);
  const topY = useTransform(p, [0.42, 0.72], [-150, 0]);
  const topOpacity = useTransform(p, [0.42, 0.62], [0, 1]);
  const bladeY = useTransform(p, [0.58, 0.82], [-90, 0]);
  const bladeOpacity = useTransform(p, [0.58, 0.76], [0, 1]);
  const rest = useTransform(p, [0.76, 0.86], [0, 1]);
  const shine = useTransform(p, [0.82, 0.995], [-600, 1750]);

  const image = <image href={SRC} {...VIEW} />;
  const maskArea = { maskUnits: "userSpaceOnUse" as const, x: 140, y: -200, width: 1120, height: 1640 };

  return (
    <div ref={ref} className={`aspect-[920/1228] ${className}`}>
      {!mounted || reduce ? (
        <Emblem className="h-full text-gold-light" />
      ) : (
        <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`} className="h-full w-full overflow-visible" aria-hidden>
          <defs>
            <mask id={`${id}-body`} {...maskArea}>
              <motion.polygon points={HEXAGON} fill="#fff" style={{ scale: hexScale, opacity: hexOpacity }} />
              {[LEFT, RIGHT].map((d) => (
                <motion.path key={d} d={d} fill="none" stroke="#fff" strokeWidth={210} style={{ pathLength: laurel, opacity: laurelOpacity }} />
              ))}
              {/* garante o brasão inteiro ao final */}
              <motion.rect x={140} y={-200} width={1120} height={1640} fill="#fff" style={{ opacity: rest }} />
              <rect {...TOP} fill="#000" />
              <rect {...BLADE} fill="#000" />
            </mask>
            <clipPath id={`${id}-top`}>
              <rect {...TOP} />
            </clipPath>
            <clipPath id={`${id}-blade`}>
              <rect {...BLADE} />
            </clipPath>
            <mask id={`${id}-shape`} {...maskArea} style={{ maskType: "alpha" }}>
              {image}
            </mask>
            <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff6dc" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff6dc" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g mask={`url(#${id}-body)`}>{image}</g>
          <motion.g style={{ y: topY, opacity: topOpacity }}>
            <g clipPath={`url(#${id}-top)`}>{image}</g>
          </motion.g>
          <motion.g style={{ y: bladeY, opacity: bladeOpacity }}>
            <g clipPath={`url(#${id}-blade)`}>{image}</g>
          </motion.g>

          <g mask={`url(#${id}-shape)`}>
            <g transform="skewX(-18)">
              <motion.rect y={-200} width={300} height={1700} fill={`url(#${id}-light)`} style={{ x: shine }} />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
