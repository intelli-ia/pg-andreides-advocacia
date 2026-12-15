"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

const roman = ["I", "II", "III", "IV", "V"];
const hexagon = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";

/** Passos numerados em romano; cada trecho do filete se desenha até o passo seguinte. */
export default function Timeline({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-12">
      {steps.map((step, i) => (
        <li key={step.title} className="relative pb-11 pl-[4.5rem] last:pb-0 sm:pl-24">
          {i < steps.length - 1 && (
            <motion.span
              aria-hidden
              initial="off"
              whileInView="on"
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              className="absolute bottom-0 left-6 top-[3.5rem] w-px"
            >
              <motion.span
                data-reveal
                variants={{ off: { scaleY: 0 }, on: { scaleY: 1 } }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease: [0.45, 0, 0.2, 1] }}
                className="absolute inset-0 origin-top bg-gold"
              />
            </motion.span>
          )}
          {/* o selo fica fora do Reveal: o transform da animação deslocaria o posicionamento absoluto */}
          <motion.span
            aria-hidden
            data-reveal
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute left-0 top-0 flex h-[3.5rem] w-12 items-center justify-center bg-navy font-heading text-lg text-gold-light ${hexagon}`}
          >
            {roman[i]}
          </motion.span>
          <Reveal delay={i * 0.08}>
            <h3 className="pt-3 font-heading text-[1.375rem] leading-snug sm:text-2xl">{step.title}</h3>
            <p className="mt-3 max-w-[36rem] text-[0.9375rem] font-light leading-[1.85] text-muted">{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
