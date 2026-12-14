import Image from "next/image";
import CTAButton from "@/components/ui/CTAButton";
import ImageReveal from "@/components/ui/ImageReveal";
import Ornament from "@/components/ui/Ornament";
import Reveal from "@/components/ui/Reveal";
import Timeline from "@/components/ui/Timeline";
import WaveLines from "@/components/ui/WaveLines";
import { PHOTOS } from "@/lib/config";
import { PROCESS } from "@/lib/content";

/** Dobra 3 · Como funciona o atendimento: imagem ao lado dos três passos ligados por um filete. */
export default function Process() {
  return (
    <section id="atendimento" className="relative isolate overflow-hidden bg-sand py-24 md:py-32">
      <WaveLines className="absolute inset-x-0 bottom-0 -z-10 h-2/3 w-full text-gold/25" />

      {/* no computador as duas colunas têm a mesma altura: a imagem acompanha o texto */}
      <div className="shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch lg:gap-24">
        {/* no celular os passos vêm primeiro; a imagem fecha o bloco */}
        <div className="relative order-last mx-auto aspect-[4/5] w-full max-w-[25rem] lg:order-first lg:aspect-auto lg:h-full lg:max-w-none">
          <ImageReveal className="absolute inset-0 bg-navy/10">
            <Image src={PHOTOS.office} alt="" fill sizes="(min-width: 1024px) 34rem, 90vw" className="object-cover saturate-[0.8]" />
            <div aria-hidden className="absolute inset-0 bg-navy/15" />
          </ImageReveal>
          <span aria-hidden className="pointer-events-none absolute inset-3 border border-gold-light/70 sm:inset-4" />
        </div>

        <div>
          <Reveal>
            <h2 className="type-section font-heading">{PROCESS.title}</h2>
            <Ornament className="mt-8" />
          </Reveal>

          <Timeline steps={PROCESS.steps} />

          <Reveal className="mt-12 sm:pl-24">
            <CTAButton label={PROCESS.cta} className="w-full sm:w-auto" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
