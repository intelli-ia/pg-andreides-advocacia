import Image from "next/image";

/** Retrato da abertura, com moldura fina dourada deslocada. */
export default function Portrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative">
      <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 border border-gold/45 sm:translate-x-5 sm:translate-y-5" />
      <div className="relative aspect-[4/5] overflow-hidden bg-navy-soft">
        <Image
          src={src}
          alt={alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 396px, (min-width: 640px) 380px, (min-width: 448px) 388px, calc(100vw - 60px)"
          className="object-cover"
        />
      </div>
    </div>
  );
}
