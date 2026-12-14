/**
 * Logo oficial pintada com a cor do texto (o SVG serve de máscara), para usar o mesmo
 * arquivo em fundo claro ou escuro. `full` inclui o nome; sem ele, só o brasão.
 * Defina a largura ou a altura em `className`.
 */
export default function Emblem({ full = false, label, className = "" }: { full?: boolean; label?: string; className?: string }) {
  const url = `url(/marca/${full ? "logo-completa" : "emblema"}.svg) center / contain no-repeat`;
  return (
    <span
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={`block shrink-0 bg-current ${full ? "aspect-[1399/1490]" : "aspect-[920/1228]"} ${className}`}
      style={{ mask: url, WebkitMask: url }}
    />
  );
}
