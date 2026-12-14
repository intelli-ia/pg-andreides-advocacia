import Image from "next/image";
import CTAButton from "@/components/ui/CTAButton";
import ImageReveal from "@/components/ui/ImageReveal";
import Ornament from "@/components/ui/Ornament";
import Reveal from "@/components/ui/Reveal";
import { PHOTOS } from "@/lib/config";
import { ABOUT } from "@/lib/content";

/** Dobra 4 · Sobre o Marcos: retrato ao lado do texto, OAB logo abaixo do nome. */
export default function About() {
  return (
    <section id="sobre" className="bg-ivory py-24 md:py-32">
      {/* no computador as duas colunas têm a mesma altura: o retrato acompanha o texto */}
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch lg:gap-24">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[25rem] lg:aspect-auto lg:h-full lg:max-w-none">
          <ImageReveal className="absolute inset-0 bg-navy">
            <Image src={PHOTOS.marcosAbout} alt="Retrato profissional de Marcos Andreides" fill sizes="(min-width: 1024px) 40rem, 90vw" className="object-cover object-top" />
          </ImageReveal>
          <span aria-hidden className="pointer-events-none absolute inset-3 border border-gold-light/70 sm:inset-4" />
        </div>

        <div>
          <Reveal>
            <h2 className="type-section font-heading">{ABOUT.title}</h2>
            <p className="mt-5 flex items-center gap-4 text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-gold-ink">
              <span aria-hidden className="h-px w-10 bg-gold" />
              {ABOUT.role}
            </p>
            <Ornament className="mt-8" />
          </Reveal>

          <div className="mt-10 space-y-6">
            {ABOUT.text.map((paragraph, i) => (
              <Reveal key={paragraph} delay={i * 0.06}>
                <p
                  className={
                    i === 0
                      ? "text-pretty font-heading text-[1.375rem] leading-[1.6] sm:text-2xl"
                      : "max-w-[40rem] text-pretty font-light leading-[1.9] text-muted"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-11">
            <CTAButton label={ABOUT.cta} className="w-full sm:w-auto" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
