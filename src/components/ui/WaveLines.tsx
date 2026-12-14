/** Feixe de linhas finas onduladas: textura das seções escuras, traço em currentColor. */
export default function WaveLines({ className = "", count = 36 }: { className?: string; count?: number }) {
  const paths = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const y0 = 40 + t * 120;
    const c1 = -60 + t * 260;
    const c2 = 360 - t * 210;
    const y1 = 210 + t * 180;
    return `M-40 ${y0.toFixed(1)} C 380 ${c1.toFixed(1)}, 820 ${c2.toFixed(1)}, 1480 ${y1.toFixed(1)}`;
  });
  return (
    <svg viewBox="0 0 1440 600" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth={0.7} className={className} aria-hidden>
      {paths.map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
