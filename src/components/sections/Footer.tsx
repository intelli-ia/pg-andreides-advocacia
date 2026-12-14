import Emblem from "@/components/ui/Emblem";
import WaveLines from "@/components/ui/WaveLines";
import { AREAS, BRAND, HERO, IDENTIFICATION, NAV } from "@/lib/content";
import { externalProps } from "@/lib/links";

export default function Footer() {
  const title = "font-heading text-lg text-gold-light";
  const link = "text-sm font-light text-sand/75 transition-colors hover:text-white";
  return (
    <footer className="relative isolate overflow-hidden border-t border-gold/20 bg-navy-deep pt-20 text-white">
      <WaveLines className="absolute -left-1/4 bottom-0 -z-10 h-full w-[150%] text-gold/[0.08]" />
      <div className="shell">
        <div className="grid gap-12 pb-16 md:grid-cols-[1.3fr_0.8fr_1.1fr] md:gap-10">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Emblem full label="Andreides Advocacia e Assessoria Jurídica" className="w-56 text-gold-light" />
            <p className="mt-7 max-w-[20rem] text-sm font-light leading-[1.8] text-sand/75">{HERO.subtitle}</p>
          </div>

          <nav aria-label="Rodapé">
            <p className={title}>{BRAND}</p>
            <ul className="mt-6 space-y-3.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...externalProps(l.href)} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={title}>{AREAS.featuredTitle}</p>
            <ul className="mt-6 space-y-3.5">
              {AREAS.featured.map((a) => (
                <li key={a.title}>
                  <a href="#areas" className={link}>
                    {a.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* folga à direita para o botão flutuante */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-7 pr-16 text-xs font-light text-sand/65 md:flex-row md:justify-between md:pr-0">
          <p>
            © {new Date().getFullYear()} {BRAND}
          </p>
          <p>{IDENTIFICATION.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
