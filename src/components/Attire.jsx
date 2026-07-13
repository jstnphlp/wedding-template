const colorPalette = [
  { color: 'bg-tertiary-fixed-dim', name: 'SAGE' },
  { color: 'bg-[#E5B6B6]', name: 'MAUVE' },
  { color: 'bg-secondary-fixed', name: 'SAND' },
  { color: 'bg-[#9A5151]', name: 'ROSE' },
];

export default function Attire() {
  return (
    <section className="py-stack-lg bg-surface-container-low">
      <div className="max-w-container-max mx-auto px-gutter flex flex-col items-center text-center fade-in">
        <span
          className="material-symbols-outlined text-primary mb-6"
          style={{ fontVariationSettings: "'FILL' 0, 'wght' 200" }}
        >
          local_florist
        </span>
        <h2 className="font-display-names text-headline-lg text-primary italic mb-6">
          Wedding Attire
        </h2>
        <p className="max-w-xl font-body-lg text-on-surface-variant italic mb-10 leading-relaxed">
          We invite you to join us in semi-formal attire. Our color palette is inspired by the
          autumn harvest—feel free to embrace these tones in your dress.
        </p>
        <div className="flex gap-4 md:gap-8 mb-12">
          {colorPalette.map((swatch) => (
            <div key={swatch.name} className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 md:w-16 md:h-16 rounded-full ${swatch.color} shadow-inner border border-white/50`}
              />
              <span className="font-label-caps text-[10px] text-secondary">{swatch.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
