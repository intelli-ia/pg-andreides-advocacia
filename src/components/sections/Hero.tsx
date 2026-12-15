import CTAButton from "@/components/ui/CTAButton";
import Parallax from "@/components/ui/Parallax";
import Portrait from "@/components/ui/Portrait";
import { PHOTOS } from "@/lib/config";
import { HERO, IDENTIFICATION } from "@/lib/content";

/** Dobra 1 · Abertura: título à esquerda, retrato ao lado, identificação sobre um filete. */
export default function Hero() {
  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-white">
      <Parallax src={PHOTOS.hero} className="slow-zoom" preload />
      <div aria-hidden className="absolute inset-0 -z-20 bg-navy mix-blend-multiply opacity-35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,28,40,0.93)_0%,rgba(16,35,49,0.76)_48%,rgba(20,43,59,0.3)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy-deep to-transparent" />

      <div className="shell relative flex flex-1 flex-col justify-center pb-10 pt-28 lg:pb-12 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <h1 className="rise type-hero font-heading font-normal [animation-delay:80ms]">
              <span className="block">{HERO.title[0]}</span>{" "}
              <span className="block italic text-gold-light">{HERO.title[1]}</span>{" "}
              <span className="mt-4 block text-xl leading-snug tracking-normal sm:text-2xl">— {HERO.practiceTitle}</span>
            </h1>
            <p className="rise mt-7 max-w-[34rem] text-pretty text-lg font-light leading-relaxed text-sand [animation-delay:180ms] sm:text-[1.375rem]">
              {HERO.subtitle}
            </p>
            <div className="rise mt-10 flex flex-col gap-3 [animation-delay:280ms] sm:flex-row sm:flex-wrap sm:gap-4">
              <CTAButton label={HERO.primary} />
              <CTAButton label={HERO.secondary} href="#areas" variant="outline-light" />
            </div>
          </div>

          <div className="rise mx-auto w-full max-w-[25rem] pr-3 [animation-delay:220ms] sm:pr-5 lg:mr-0 lg:max-w-[min(26rem,52svh)]">
            <Portrait src={PHOTOS.marcosHero} alt="Retrato de Marcos Andreides" />
          </div>
        </div>

        <div className="rise mt-16 flex items-center gap-4 [animation-delay:360ms] lg:mt-14">
          <span aria-hidden className="h-[9px] w-[9px] shrink-0 rounded-full bg-gold-light" />
          <p className="text-xs uppercase leading-relaxed tracking-[0.18em] text-sand/85 sm:text-[0.8125rem]">{IDENTIFICATION.join(" · ")}</p>
          <span aria-hidden className="hidden h-px flex-1 bg-sand/20 sm:block" />
        </div>
      </div>
    </section>
  );
}
