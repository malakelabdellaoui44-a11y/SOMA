'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Minus, Plus } from 'lucide-react';
import { ReactNode } from 'react';
import { Offre, V, euros } from '@/lib/data';
import { Statut } from '@/lib/engine';

/** Apparition douce au défilement. */
export function Reveal({ children, delay = 0, className = '', y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduit = useReducedMotion();
  return (
    <motion.div className={className}
      initial={reduit ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** Titre révélé mot à mot. */
export function TitreRevele({ lignes, className = '', as: Tag = 'h1' }: { lignes: ReactNode[]; className?: string; as?: 'h1' | 'h2' }) {
  const reduit = useReducedMotion();
  return (
    <Tag className={className}>
      {lignes.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" initial={reduit ? false : { y: '105%' }} animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Monogramme({ o, taille = 'md' }: { o: Offre; taille?: 'sm' | 'md' | 'lg' }) {
  const t = { sm: 'w-9 h-9 text-[15px]', md: 'w-12 h-12 text-[19px]', lg: 'w-16 h-16 text-[26px]' }[taille];
  return (
    <span className={`${t} rounded-full border border-taupe/60 bg-ivory grid place-content-center font-serif italic text-espresso flex-none`}
      title={`${o.logiciel} : monogramme SŌMA, le logiciel n'est pas reproduit`}>{o.monogramme}</span>
  );
}

export function Prix({ o, grand = false }: { o: Offre; grand?: boolean }) {
  if (o.prix === null) return (
    <span className="leading-tight"><span className={`font-serif ${grand ? 'text-[34px]' : 'text-[26px]'}`}>Sur devis</span>
      <span className="block text-[12px] text-muted">Tarif non public</span></span>
  );
  return (
    <span className="leading-tight">
      <span className={`font-serif ${grand ? 'text-[40px]' : 'text-[30px]'}`}>{o.prix === 0 ? 'Gratuit' : euros(o.prix)}</span>
      {o.prix > 0 && <span className="text-[12px] text-muted"> HT / mois</span>}
      {o.prixStatut === 'divergent' && <span className="block text-[12px] text-terracotta">Tarif à confirmer, les sources divergent</span>}
      {o.prixStatut === 'public' && o.prixNote && <span className="block text-[12px] text-muted">{o.prixNote}</span>}
    </span>
  );
}

const VAL: Record<V, { label: string; cls: string; icone: ReactNode }> = {
  oui: { label: 'Disponible', cls: 'bg-olive text-ivory border-olive', icone: <Check size={11} strokeWidth={2.2} /> },
  non: { label: 'Non proposé', cls: 'bg-transparent text-taupe border-stone', icone: <Minus size={11} strokeWidth={2} /> },
  option: { label: 'Forfait supérieur', cls: 'bg-sage-soft text-olive border-sage', icone: <Plus size={11} strokeWidth={2} /> },
  inconnu: { label: 'Non vérifié', cls: 'bg-transparent text-terracotta border-terracotta border-dashed', icone: <span className="text-[10px] font-bold leading-none">?</span> },
};
export const LIBELLE_VALEUR = (v: V) => VAL[v].label;

export function Pastille({ v, avecTexte = false }: { v: V; avecTexte?: boolean }) {
  const c = VAL[v];
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`w-[18px] h-[18px] rounded-full border grid place-content-center flex-none ${c.cls}`} role="img" aria-label={c.label}>{c.icone}</span>
      {avecTexte && <span className="text-[13px]">{c.label}</span>}
    </span>
  );
}

const DE_STATUT: Record<Statut, V> = { ok: 'oui', manque: 'non', partiel: 'option', verifier: 'inconnu' };
export const PastilleStatut = ({ s }: { s: Statut }) => <Pastille v={DE_STATUT[s]} />;

export function Legende() {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-muted">
      {(['oui', 'option', 'inconnu', 'non'] as V[]).map(v => <Pastille key={v} v={v} avecTexte />)}
    </div>
  );
}

/** Barre de compatibilité : couverts / forfait supérieur / à vérifier / absents. */
export function Jauge({ ok, partiel, verifier, manque, total }: { ok: number; partiel: number; verifier: number; manque: number; total: number }) {
  if (!total) return null;
  const w = (n: number) => `${(n / total) * 100}%`;
  return (
    <div className="flex h-[3px] w-full bg-stone/60 overflow-hidden" aria-hidden="true">
      <span className="bg-olive transition-all duration-700" style={{ width: w(ok) }} />
      <span className="bg-sage transition-all duration-700" style={{ width: w(partiel) }} />
      <span className="bg-rose transition-all duration-700" style={{ width: w(verifier) }} />
      <span className="bg-taupe/50 transition-all duration-700" style={{ width: w(manque) }} />
    </div>
  );
}

export function EnTeteSection({ label, titre, texte, className = '' }: { label: string; titre: ReactNode; texte?: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="label">{label}</p>
      <h2 className="display t-2 mt-4 max-w-[18ch]">{titre}</h2>
      {texte && <p className="mt-5 max-w-[56ch] text-[17px] text-muted">{texte}</p>}
    </Reveal>
  );
}
