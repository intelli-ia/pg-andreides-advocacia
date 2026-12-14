"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WHATSAPP_URL } from "@/lib/config";
import { CONTACT } from "@/lib/content";

/**
 * Acompanha a rolagem no canto da tela. Entra depois da primeira dobra e sai quando
 * o bloco de contato está visível. Sem pulsar, para manter a sobriedade.
 */
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const hero = document.getElementById("topo");
        const end = document.getElementById("contato");
        if (!hero) return;
        const pastHero = hero.getBoundingClientRect().bottom < 120;
        const atEnd = !!end && end.getBoundingClientRect().top < window.innerHeight * 0.7;
        setVisible(pastHero && !atEnd);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const external = WHATSAPP_URL.startsWith("http");

  return (
    <a
      href={WHATSAPP_URL}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={CONTACT.cta}
      inert={!visible}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-navy text-gold-light shadow-[0_16px_34px_-12px_rgba(12,28,40,0.7)] transition-all duration-500 hover:bg-gold hover:text-navy-deep sm:right-7 md:bottom-7 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
