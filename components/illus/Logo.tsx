export function Symbole({ className = '', trait = 1.2 }: { className?: string; trait?: number }) {
  // Une respiration : une tête, puis un mouvement qui s'enroule et se déploie.
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth={trait} strokeLinecap="round" aria-hidden="true">
      <circle cx="16" cy="6.2" r="2.4" />
      <path d="M16 10.5c-6.4 2.2-6.6 8 0 9.6 6.6 1.6 6.4 7.4 0 9.4" />
      <path d="M8.5 15.5c2.5 1.6 4.4 1.7 7.5 1.2M23.5 22c-2.4-1.4-4.6-1.6-7.5-1.2" opacity=".55" />
    </svg>
  );
}

export function Logo({ grand = false }: { grand?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-espresso ${grand ? '' : ''}`}>
      <Symbole className={grand ? 'w-14 h-14' : 'w-6 h-6'} trait={grand ? 0.8 : 1.2} />
      <span className={`font-serif tracking-[0.18em] ${grand ? 'text-[clamp(72px,14vw,200px)] leading-none tracking-[0.08em]' : 'text-[22px] leading-none'}`}>
        SŌMA<span className="text-terracotta">.</span>
      </span>
    </span>
  );
}
