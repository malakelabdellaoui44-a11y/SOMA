'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Box, Image as ImageIcon } from 'lucide-react';
import Studio2D from './Studio2D';
import type { ObjetStudio } from './Studio3D';
import { STADES_STUDIO } from '@/lib/guides';

const Studio3D = dynamic(() => import('./Studio3D'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-content-center label">Le studio s’installe…</div>,
});

export const ETAPE_PAR_OBJET: Record<ObjetStudio, number> = { miroir: 2, calendrier: 4, reformer: 4, accueil: 5 };

function webglDispo() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

export default function StudioVivant({ stade, onChoisir, hauteur = 'h-[420px] md:h-[520px]', compact = false }: { stade: number; onChoisir: (o: ObjetStudio) => void; hauteur?: string; compact?: boolean }) {
  const [mode, setMode] = useState<'3d' | '2d' | null>(null);
  const [mouvementReduit, setMouvementReduit] = useState(false);
  useEffect(() => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMouvementReduit(reduit);
    setMode(webglDispo() ? '3d' : '2d');
  }, []);
  const info = STADES_STUDIO[stade - 1];

  return (
    <div className={`relative ${hauteur} bg-gradient-to-b from-almond to-ivory overflow-hidden`}>
      <div className="absolute inset-0">
        {mode === '3d' && <Studio3D stade={stade} onChoisir={onChoisir} rotationAuto={!mouvementReduit} />}
        {mode === '2d' && <div className="absolute inset-0 p-4"><Studio2D stade={stade} onChoisir={onChoisir} /></div>}
      </div>
      {!compact && (
        <div className="absolute left-5 top-5 max-w-[60%] pointer-events-none">
          <p className="label">Stade {stade} sur 5</p>
          <p className="font-serif text-[26px] leading-tight mt-1">{info.titre}</p>
          <p className="text-[13px] text-muted">{info.texte}</p>
        </div>
      )}
      <div className="absolute right-4 top-4 flex gap-1">
        <button type="button" onClick={() => setMode('3d')} disabled={mode === null} aria-pressed={mode === '3d'}
          className={`h-9 px-3 text-[12px] inline-flex items-center gap-1.5 border border-stone ${mode === '3d' ? 'bg-espresso text-ivory' : 'bg-porcelain'}`}>
          <Box size={14} strokeWidth={1.3} /> 3D
        </button>
        <button type="button" onClick={() => setMode('2d')} aria-pressed={mode === '2d'}
          className={`h-9 px-3 text-[12px] inline-flex items-center gap-1.5 border border-stone ${mode === '2d' ? 'bg-espresso text-ivory' : 'bg-porcelain'}`}>
          <ImageIcon size={14} strokeWidth={1.3} /> 2D
        </button>
      </div>
      {!compact && (
        <p className="absolute left-5 bottom-4 text-[12px] text-muted pointer-events-none">
          {mode === '3d' ? 'Faites pivoter le studio · cliquez sur un objet pour ouvrir la tâche liée' : 'Cliquez sur un objet pour ouvrir la tâche liée'}
        </p>
      )}
    </div>
  );
}
