"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import Logo from "@/components/ui/Logo";
import { BRAND, HERO, NAV } from "@/lib/content";
import { externalProps } from "@/lib/links";

/** Transparente sobre o topo; ao rolar, ganha o fundo azul. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
        solid ? "border-gold/20 bg-navy/[0.97] backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[4.5rem]" : "h-[5rem] lg:h-[6.25rem]"}`}>
        <a href="#topo" aria-label={`${BRAND}: início`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...externalProps(l.href)}
                  className="relative py-2 text-sm text-sand/85 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:text-white hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <CTAButton label={HERO.primary} variant="outline-light" size="sm" />
          </span>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-sand/35 text-sand transition-colors hover:border-gold lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* menu do celular: sobreposto, para não deslocar a página */}
      <div
        id="menu-mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full grid overflow-hidden bg-navy shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0">
          <nav aria-label="Menu" className="shell border-t border-white/10 pb-7 pt-2">
            <ul>
              {NAV.map((l) => (
                <li key={l.href} className="border-b border-white/10">
                  <a href={l.href} {...externalProps(l.href)} onClick={() => setOpen(false)} className="block py-4 font-heading text-xl text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6" onClick={() => setOpen(false)}>
              <CTAButton label={HERO.primary} className="w-full" />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
