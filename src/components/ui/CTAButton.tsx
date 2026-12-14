import { ArrowDown, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WHATSAPP_URL } from "@/lib/config";

type Props = {
  label: string;
  /** sem href, o botão leva ao WhatsApp */
  href?: string;
  variant?: "gold" | "outline-light";
  size?: "sm" | "default";
  className?: string;
};

const variants = {
  gold: "bg-gold text-navy-deep before:bg-gold-light",
  "outline-light": "border border-sand/40 text-sand before:bg-gold/15 hover:border-gold hover:text-white",
};

const sizes = {
  sm: "min-h-10 gap-2 px-5 py-2 text-[0.8125rem]",
  default: "min-h-14 gap-3 px-8 py-4 text-[0.9375rem]",
};

export default function CTAButton({ label, href, variant = "gold", size = "default", className = "" }: Props) {
  const url = href ?? WHATSAPP_URL;
  const external = url.startsWith("http");
  const toSection = href?.startsWith("#");
  const Arrow = toSection ? ArrowDown : ArrowRight;
  return (
    <a
      href={url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative isolate inline-flex items-center justify-center overflow-hidden rounded-[2px] text-center font-medium leading-snug transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out hover:before:scale-x-100 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {!href && size !== "sm" && <WhatsAppIcon className="h-5 w-5 shrink-0" />}
      <span>{label}</span>
      {size !== "sm" && (
        <Arrow
          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${toSection ? "group-hover:translate-y-0.5" : "group-hover:translate-x-1"}`}
          aria-hidden
        />
      )}
    </a>
  );
}
