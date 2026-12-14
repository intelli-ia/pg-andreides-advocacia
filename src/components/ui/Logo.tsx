import Emblem from "@/components/ui/Emblem";

/** Assinatura do cabeçalho: brasão oficial + nome em linha, legível em altura pequena. */
export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Emblem className="h-[3.25rem] text-gold-light sm:h-[3.625rem]" />
      <span className="flex flex-col">
        <span className="font-heading text-[1.0625rem] uppercase leading-none tracking-[0.06em] text-white sm:text-xl">Andreides</span>
        <span className="mt-1.5 text-[0.5625rem] font-medium uppercase leading-none tracking-[0.4em] text-sand/80 sm:text-[0.625rem]">Advocacia</span>
      </span>
    </span>
  );
}
