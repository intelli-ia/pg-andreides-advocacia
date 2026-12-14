import Image from "next/image";
import { BriefcaseBusiness, HardHat, HeartHandshake, Scale, ShoppingBag, Users } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import ImageReveal from "@/components/ui/ImageReveal";
import Ornament from "@/components/ui/Ornament";
import Reveal from "@/components/ui/Reveal";
import WaveLines from "@/components/ui/WaveLines";
import { AREAS } from "@/lib/content";

/** mesma ordem de AREAS.other */
const icons = [Scale, Users, ShoppingBag, HardHat, HeartHandshake, BriefcaseBusiness];

/**
 * Dobra 2 · Áreas de atuação, em dois ambientes:
 * destaques em fundo claro (cartões grandes, foto em cima) e
 * demais áreas em faixa azul (mosaico compacto, texto sobre a foto).
 */
export default function Areas() {
  return (
    <div id="areas">
      <section className="bg-ivory py-24 md:py-32">
        <div className="shell">
          <Reveal className="text-center">
            <h2 className="type-section font-heading">{AREAS.title}</h2>
            <Ornament center className="mt-8" />
          </Reveal>

          <Reveal className="mt-20 flex items-center gap-5">
            <h3 className="shrink-0 font-heading text-2xl italic sm:text-[1.75rem]">{AREAS.featuredTitle}</h3>
            <span aria-hidden className="h-px flex-1 bg-gold/60" />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-9">
            {AREAS.featured.map((area, i) => (
              <Reveal key={area.title} delay={(i % 2) * 0.1} className="h-full">
                <article className="group flex h-full flex-col border border-navy/10 bg-white p-3 transition-shadow duration-700 hover:shadow-[0_34px_60px_-34px_rgba(20,43,59,0.55)]">
                  <div className="relative">
                    <ImageReveal delay={(i % 2) * 0.12} className="relative aspect-[16/10] bg-navy/5">
                      <Image
                        src={area.photo}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 40rem, 100vw"
                        className="object-cover saturate-[0.75] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                      />
                      <div aria-hidden className="absolute inset-0 bg-navy/20 transition-colors duration-700 group-hover:bg-navy/5" />
                    </ImageReveal>
                    {/* moldura que surge sobre a foto */}
                    <span aria-hidden className="pointer-events-none absolute inset-4 scale-[1.04] border border-gold-light/80 opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100" />
                  </div>
                  <div className="flex-1 px-4 pb-6 pt-7 sm:px-7 sm:pb-8">
                    <h4 className="text-balance font-heading text-2xl leading-snug sm:text-[1.75rem]">{area.title}</h4>
                    <span aria-hidden className="mt-4 block h-px w-12 bg-gold transition-[width] duration-700 group-hover:w-28" />
                    <p className="mt-5 text-[0.9375rem] font-light leading-[1.8] text-muted">{area.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="outras-areas" className="relative isolate overflow-hidden border-t-4 border-gold bg-navy py-24 text-white md:py-32">
        <WaveLines className="absolute inset-x-0 top-0 -z-10 h-1/2 w-full text-gold/[0.12]" />
        <div className="shell">
          <Reveal className="text-center">
            <h3 className="type-section font-heading">{AREAS.otherTitle}</h3>
            <Ornament center className="mt-8" />
          </Reveal>

          <div className="mt-16 grid gap-4 md:grid-cols-3 lg:gap-6">
            {AREAS.other.map((area, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={area.title} delay={(i % 3) * 0.1} className="h-full">
                  <article className="group relative isolate flex h-full min-h-[23rem] flex-col justify-end overflow-hidden bg-navy-deep">
                    <Image
                      src={area.photo}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 27rem, 100vw"
                      className="-z-20 object-cover saturate-[0.6] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,28,40,0.12)_0%,rgba(12,28,40,0.55)_42%,rgba(12,28,40,0.95)_72%,#0c1c28_100%)]" />
                    <span aria-hidden className="pointer-events-none absolute inset-3 border border-gold/35 transition-all duration-700 group-hover:inset-4 group-hover:border-gold-light" />

                    <div className="px-8 pb-9 pt-32 text-center">
                      <span className="mx-auto flex h-12 w-11 items-center justify-center bg-gold text-navy-deep [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                      </span>
                      <h4 className="mt-5 text-balance font-heading text-[1.375rem] leading-snug">{area.title}</h4>
                      <p className="mx-auto mt-3 max-w-[20rem] text-pretty text-sm font-light leading-[1.75] text-sand/90">{area.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-14 flex justify-center">
            <CTAButton label={AREAS.cta} className="w-full sm:w-auto" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
