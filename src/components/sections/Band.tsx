import AssemblingEmblem from "@/components/ui/AssemblingEmblem";
import Parallax from "@/components/ui/Parallax";
import { PHOTOS } from "@/lib/config";

/** Respiro visual entre o atendimento e o "Conheça": colunas clássicas com o brasão que se monta na rolagem. Sem texto. */
export default function Band() {
  return (
    <div aria-hidden className="relative isolate flex h-[23rem] items-center justify-center overflow-hidden bg-navy-deep md:h-[33rem]">
      <Parallax src={PHOTOS.columns} className="saturate-[0.5]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_50%,rgba(12,28,40,0.9)_0%,rgba(16,35,49,0.68)_55%,rgba(16,35,49,0.55)_100%)]" />
      <span className="absolute inset-4 border border-gold/30 md:inset-6" />
      <AssemblingEmblem className="h-60 md:h-[21rem]" />
    </div>
  );
}
