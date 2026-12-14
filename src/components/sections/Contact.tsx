import { Clock, MapPin } from "lucide-react";
import AssemblingEmblem from "@/components/ui/AssemblingEmblem";
import CTAButton from "@/components/ui/CTAButton";
import Ornament from "@/components/ui/Ornament";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";
import { ADDRESS, MAP_URL, OPENING_HOURS, PHOTOS } from "@/lib/config";
import { CONTACT, IDENTIFICATION } from "@/lib/content";

/** Dobra 5 · Contato: fechamento em fundo escuro, botão em destaque e identificação abaixo. */
export default function Contact() {
  return (
    <section id="contato" className="relative isolate overflow-hidden bg-navy-deep text-center text-white">
      <Parallax src={PHOTOS.contact} className="object-bottom" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,28,40,0.93)_0%,rgba(16,35,49,0.86)_55%,rgba(12,28,40,0.8)_100%)]" />

      <div className="shell py-28 md:py-40">
        {/* moldura em filete duplo em torno do fechamento */}
        <Reveal className="relative mx-auto max-w-[56rem] border border-gold/35 px-6 py-16 sm:px-14 sm:py-20">
          <span aria-hidden className="pointer-events-none absolute inset-2 border border-gold/15" />
          <AssemblingEmblem until={0.66} className="mx-auto h-40 md:h-52" />
          <h2 className="type-section mx-auto mt-9 max-w-[36rem] font-heading">{CONTACT.title}</h2>
          <Ornament center className="mt-7" />
          <p className="mx-auto mt-7 max-w-[38rem] text-pretty font-light leading-[1.9] text-sand/90">{CONTACT.text}</p>
          <div className="relative mt-11">
            <CTAButton label={CONTACT.cta} className="w-full sm:w-auto sm:px-14" />
          </div>
          <span aria-hidden className="mx-auto mt-12 block h-px w-16 bg-gold/60" />
          <p className="mt-6 text-xs uppercase leading-relaxed tracking-[0.18em] text-sand/80">{IDENTIFICATION.join(" · ")}</p>

          {(ADDRESS || OPENING_HOURS) && (
            <ul className="relative mt-7 space-y-3 text-sm font-light text-sand/80">
              {ADDRESS && (
                <li className="flex items-start justify-center gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {MAP_URL ? (
                    <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                      {ADDRESS}
                    </a>
                  ) : (
                    ADDRESS
                  )}
                </li>
              )}
              {OPENING_HOURS && (
                <li className="flex items-start justify-center gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {OPENING_HOURS}
                </li>
              )}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  );
}
