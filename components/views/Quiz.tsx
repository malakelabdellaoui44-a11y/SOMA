'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Copy, Download, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CritKey, critLabel, euros } from '@/lib/data';
import { Cible, LIBELLE_CIBLE, LIBELLE_MEMBRES, Membres, Prefs, classer } from '@/lib/engine';
import { OFFRES } from '@/lib/data';
import { Profil, QuizReponses, useStore, Vue } from '@/lib/store';
import { Branche, IllusPratique, SceneAccueil, SceneDetail, SceneStudio } from '../illus/Scenes';
import { Jauge, Monogramme, PastilleStatut } from '../ui';

const PRATIQUES = [
  { v: 'reformer', l: 'Pilates Reformer' }, { v: 'yoga', l: 'Yoga' }, { v: 'sol', l: 'Pilates au sol' },
  { v: 'barre', l: 'Barre' }, { v: 'multi', l: 'Studio multidisciplinaire' },
];
const BUDGETS: { v: number | null; l: string; d: string }[] = [
  { v: 0, l: 'Gratuit pour commencer', d: 'Je démarre sans abonnement' },
  { v: 35, l: 'Jusqu’à 35 € par mois', d: 'L’essentiel, sans superflu' },
  { v: 60, l: 'Jusqu’à 60 € par mois', d: 'Un outil complet pour un petit studio' },
  { v: 120, l: 'Jusqu’à 120 € par mois', d: 'Un outil plus complet' },
  { v: null, l: 'Le budget n’est pas décisif', d: 'Je cherche d’abord le bon outil' },
];
const RESA = [
  { v: 'tout-en-ligne', l: 'Mes élèves réservent et paient en ligne', d: 'Réservation et paiement intégrés' },
  { v: 'reserve-en-ligne', l: 'Ils réservent en ligne, je gère le paiement', d: 'Réservation seule' },
  { v: 'moi-meme', l: 'Je gère tout moi-même', d: 'Un agenda et des factures me suffisent' },
] as const;
const ESSENTIELS: CritKey[] = ['trimestre', 'reconduit', 'attente', 'visio', 'replay', 'app', 'widget', 'factures'];

export const PROFILS: Record<Profil, { nom: string; phrase: string; palette: { n: string; c: string }[]; ambiance: string[] }> = {
  intimiste: { nom: 'Le Studio Intimiste', phrase: 'Peu d’élèves, beaucoup d’attention : un lieu où chacun est appelé par son prénom.', palette: [{ n: 'Lin', c: '#F5F0E7' }, { n: 'Argile', c: '#D8B8AD' }, { n: 'Chêne', c: '#B88D66' }, { n: 'Espresso', c: '#392E28' }], ambiance: ['sol', 'yoga'] },
  signature: { nom: 'Le Studio Signature', phrase: 'Des reformers en bois, une expérience soignée de l’accueil à la dernière minute du cours.', palette: [{ n: 'Travertin', c: '#E2D6C3' }, { n: 'Olive', c: '#454D3B' }, { n: 'Terracotta', c: '#B87960' }, { n: 'Ivoire', c: '#F8F5EF' }], ambiance: ['reformer', 'barre'] },
  mouvement: { nom: 'Le Studio en Mouvement', phrase: 'En salle, en visio, en replay : votre pratique voyage avec vos élèves.', palette: [{ n: 'Sauge', c: '#A8B09A' }, { n: 'Sable', c: '#E1D2BF' }, { n: 'Rose poudré', c: '#D8B8AD' }, { n: 'Charbon', c: '#282823' }], ambiance: ['yoga', 'sol'] },
  collectif: { nom: 'Le Collectif Bien-être', phrase: 'Plusieurs pratiques, plusieurs voix, une même maison pour toutes.', palette: [{ n: 'Amande', c: '#EFE7DB' }, { n: 'Sauge', c: '#A8B09A' }, { n: 'Olive', c: '#454D3B' }, { n: 'Terracotta', c: '#B87960' }], ambiance: ['multi', 'reformer'] },
};

export function profilDe(r: QuizReponses): Profil {
  if (r.pratique === 'multi' || r.cible === 'studio') return 'collectif';
  if (r.pratique === 'reformer' && r.cible !== 'solo' && (r.budget === null || r.budget >= 60)) return 'signature';
  if (r.essentiels.includes('visio') || r.essentiels.includes('replay')) return 'mouvement';
  return 'intimiste';
}

export function prefsDe(r: QuizReponses): Prefs {
  const besoins = new Set<CritKey>(r.essentiels as CritKey[]);
  if (r.reservations === 'tout-en-ligne') { besoins.add('reservation'); besoins.add('paiement'); }
  if (r.reservations === 'reserve-en-ligne') besoins.add('reservation');
  return { budget: r.budget, cible: r.cible, membres: r.membres, besoins: [...besoins] };
}

const VIDE: QuizReponses = { pratique: null, cible: null, membres: null, budget: null, reservations: null, essentiels: [] };

function Choix({ actif, onClick, titre, detail }: { actif: boolean; onClick: () => void; titre: string; detail?: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={actif}
      className={`w-full text-left px-5 py-4 border transition-all duration-500 flex items-center gap-4 ${actif ? 'border-olive bg-porcelain' : 'border-stone hover:border-taupe bg-ivory'}`}>
      <span className={`w-4 h-4 rounded-full border flex-none transition-all duration-500 ${actif ? 'border-olive bg-olive shadow-[inset_0_0_0_3px_#FDFBF8]' : 'border-taupe'}`} />
      <span><span className="block text-[16px]">{titre}</span>{detail && <span className="block text-[13px] text-muted">{detail}</span>}</span>
    </button>
  );
}

function svgCarte(nom: string, phrase: string, palette: { n: string; c: string }[], priorites: string[], reco: string) {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 1200 1500">
<rect width="1200" height="1500" fill="#F8F5EF"/><rect x="40" y="40" width="1120" height="1420" fill="none" stroke="#DED8CF"/>
<text x="100" y="150" font-family="Manrope, sans-serif" font-size="22" letter-spacing="6" fill="#6E6259">CARTE D'IDENTITÉ DU STUDIO · SŌMA.</text>
<text x="100" y="300" font-family="Instrument Serif, Georgia, serif" font-size="110" fill="#392E28">${esc(nom)}</text>
<text x="100" y="380" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="40" fill="#6E6259">${esc(phrase)}</text>
${palette.map((p, i) => `<rect x="${100 + i * 250}" y="470" width="220" height="300" fill="${p.c}"/><text x="${100 + i * 250}" y="810" font-family="Manrope, sans-serif" font-size="22" fill="#392E28">${esc(p.n)} · ${p.c}</text>`).join('')}
<text x="100" y="930" font-family="Manrope, sans-serif" font-size="22" letter-spacing="6" fill="#6E6259">PRIORITÉS</text>
${priorites.map((p, i) => `<text x="100" y="${990 + i * 50}" font-family="Manrope, sans-serif" font-size="30" fill="#392E28">— ${esc(p)}</text>`).join('')}
<text x="100" y="1330" font-family="Manrope, sans-serif" font-size="22" letter-spacing="6" fill="#6E6259">LOGICIEL RECOMMANDÉ</text>
<text x="100" y="1400" font-family="Instrument Serif, Georgia, serif" font-size="60" fill="#454D3B">${esc(reco)}</text>
</svg>`;
}

export default function Quiz({ aller }: { aller: (v: Vue) => void }) {
  const { etat, maj } = useStore();
  const [r, setR] = useState<QuizReponses>(etat.quiz?.reponses ?? VIDE);
  const [i, setI] = useState(etat.quiz ? 6 : 0);
  const [dir, setDir] = useState(1);
  const [copie, setCopie] = useState<string | null>(null);
  const total = 6;

  const peutContinuer = [r.pratique !== null, r.cible !== null, r.membres !== null, true, r.reservations !== null, true][i] ?? true;
  const suivant = () => {
    setDir(1);
    if (i === total - 1) {
      const profil = profilDe(r);
      maj(e => ({ ...e, quiz: { reponses: r, profil, date: new Date().toISOString() }, prefs: prefsDe(r) }));
    }
    setI(n => Math.min(n + 1, total));
  };
  const precedent = () => { setDir(-1); setI(n => Math.max(n - 1, 0)); };
  const recommencer = () => { setR(VIDE); setDir(-1); setI(0); };

  const Q = [
    {
      titre: <>Quelle pratique <em>proposez-vous</em> ?</>, image: null,
      corps: (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
          {PRATIQUES.map(p => (
            <button key={p.v} type="button" onClick={() => setR({ ...r, pratique: p.v })} aria-pressed={r.pratique === p.v}
              className={`group text-left border transition-all duration-500 ${r.pratique === p.v ? 'border-olive' : 'border-stone hover:border-taupe'}`}>
              <span className="block aspect-[4/5] overflow-hidden img-zoom"><IllusPratique type={p.v} className="w-full h-full" /></span>
              <span className="flex items-center justify-between px-4 py-3 bg-porcelain">
                <span className="text-[14px]">{p.l}</span>
                <span className={`w-3.5 h-3.5 rounded-full border ${r.pratique === p.v ? 'bg-olive border-olive' : 'border-taupe'}`} />
              </span>
            </button>
          ))}
        </div>
      ),
    },
    {
      titre: <>Quelle est la taille <em>de votre studio</em> ?</>, image: <SceneAccueil className="w-full h-full" />,
      corps: <div className="grid gap-3">{(Object.keys(LIBELLE_CIBLE) as Cible[]).map(c => <Choix key={c} actif={r.cible === c} onClick={() => setR({ ...r, cible: c })} titre={LIBELLE_CIBLE[c]} />)}</div>,
    },
    {
      titre: <>Combien de membres <em>accueillez-vous</em> ?</>, image: <SceneDetail className="w-full h-full" />,
      corps: <div className="grid gap-3">{(Object.keys(LIBELLE_MEMBRES) as Membres[]).map(m => <Choix key={m} actif={r.membres === m} onClick={() => setR({ ...r, membres: m })} titre={LIBELLE_MEMBRES[m]} />)}</div>,
    },
    {
      titre: <>Quel est votre <em>budget mensuel</em> ?</>, image: <SceneStudio className="w-full h-full" />,
      corps: <div className="grid gap-3">{BUDGETS.map(b => <Choix key={String(b.v)} actif={r.budget === b.v} onClick={() => setR({ ...r, budget: b.v })} titre={b.l} detail={b.d} />)}</div>,
    },
    {
      titre: <>Comment souhaitez-vous <em>gérer vos réservations</em> ?</>, image: <SceneAccueil className="w-full h-full" />,
      corps: <div className="grid gap-3">{RESA.map(x => <Choix key={x.v} actif={r.reservations === x.v} onClick={() => setR({ ...r, reservations: x.v })} titre={x.l} detail={x.d} />)}</div>,
    },
    {
      titre: <>Quelles fonctionnalités sont <em>essentielles</em> ?</>, image: <SceneDetail className="w-full h-full" />,
      corps: (
        <div className="grid sm:grid-cols-2 gap-2.5">
          {ESSENTIELS.map(k => {
            const on = r.essentiels.includes(k);
            return (
              <label key={k} className={`cursor-pointer flex items-center gap-3 px-4 py-3.5 border transition-all duration-500 ${on ? 'border-olive bg-porcelain' : 'border-stone hover:border-taupe'}`}>
                <input type="checkbox" className="check" checked={on} onChange={() => setR({ ...r, essentiels: on ? r.essentiels.filter(x => x !== k) : [...r.essentiels, k] })} />
                <span className="text-[14px]">{critLabel(k)}</span>
              </label>
            );
          })}
          <p className="sm:col-span-2 text-[13px] text-muted mt-2">Aucune n’est obligatoire : vous pouvez passer cette question.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="wrap pt-[112px] min-h-[100svh]">
      <div className="flex items-center justify-between gap-6">
        <p className="label">Quel est l’ADN de votre studio ?</p>
        <span className="text-[13px] text-muted">{i < total ? `Question ${i + 1} sur ${total}` : 'Votre carte d’identité'}</span>
      </div>
      <Branche progression={Math.min(i, total) / total} className="w-full max-w-[520px] h-auto mt-3" />

      <AnimatePresence mode="wait" custom={dir}>
        {i < total ? (
          <motion.section key={i} custom={dir} initial={{ opacity: 0, x: dir * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -40 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`mt-10 grid gap-10 lg:gap-16 ${Q[i].image ? 'lg:grid-cols-[1fr_1.1fr]' : ''}`}>
            {Q[i].image && <div className="hidden lg:block aspect-[4/5] max-h-[68svh] rounded-t-[999px] overflow-hidden">{Q[i].image}</div>}
            <div className="flex flex-col">
              <h1 className="display t-2 max-w-[16ch]">{Q[i].titre}</h1>
              <div className="mt-10">{Q[i].corps}</div>
              <div className="mt-10 flex items-center justify-between gap-4">
                <button type="button" onClick={precedent} disabled={i === 0} className="link disabled:opacity-30"><ArrowLeft size={14} strokeWidth={1.4} /> Précédent</button>
                <button type="button" onClick={suivant} disabled={!peutContinuer} className="btn btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
                  {i === total - 1 ? 'Découvrir mon profil' : 'Continuer'} <ArrowRight size={15} strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </motion.section>
        ) : (
          <Resultat key="res" r={r} copie={copie} setCopie={setCopie} recommencer={recommencer} aller={aller} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Resultat({ r, copie, setCopie, recommencer, aller }: { r: QuizReponses; copie: string | null; setCopie: (s: string | null) => void; recommencer: () => void; aller: (v: Vue) => void }) {
  const profil = PROFILS[profilDe(r)];
  const prefs = prefsDe(r);
  const classement = useMemo(() => classer(OFFRES, prefs), [prefs]);
  const top = classement.slice(0, 3);
  const pratique = PRATIQUES.find(p => p.v === r.pratique)?.l ?? '—';
  const priorites = [
    pratique,
    r.cible ? LIBELLE_CIBLE[r.cible] : null,
    r.budget === null ? 'Budget non décisif' : r.budget === 0 ? 'Démarrer gratuitement' : `Budget jusqu’à ${euros(r.budget)} HT par mois`,
    ...prefs.besoins.slice(0, 3).map(k => critLabel(k)),
  ].filter(Boolean) as string[];
  const recoNom = `${top[0].o.logiciel} · ${top[0].o.offre}`;

  const telecharger = () => {
    try {
      const blob = new Blob([svgCarte(profil.nom, profil.phrase, profil.palette, priorites.slice(0, 5), recoNom)], { type: 'image/svg+xml' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'carte-studio-soma.svg'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      setCopie('Téléchargement lancé. S’il ne démarre pas, utilisez « Copier le résumé ».');
    } catch { setCopie('Le téléchargement n’est pas disponible ici : utilisez « Copier le résumé ».'); }
  };
  const copier = async () => {
    const t = `${profil.nom}\n${profil.phrase}\n\nPriorités : ${priorites.join(', ')}\nLogiciel recommandé : ${recoNom}\nPalette : ${profil.palette.map(p => `${p.n} ${p.c}`).join(', ')}`;
    try { await navigator.clipboard.writeText(t); setCopie('Résumé copié.'); } catch { setCopie('La copie a été refusée par le navigateur.'); }
  };

  return (
    <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="mt-10">
      <div className="card p-7 md:p-12 grid lg:grid-cols-[1.1fr_1fr] gap-12">
        <div>
          <p className="label">Carte d’identité du studio</p>
          <h1 className="display text-[clamp(48px,7vw,96px)] mt-5">{profil.nom.split(' ').slice(0, -1).join(' ')} <em>{profil.nom.split(' ').slice(-1)}</em></h1>
          <p className="mt-5 font-serif italic text-[24px] text-muted max-w-[34ch] leading-snug">{profil.phrase}</p>

          <p className="label mt-12 mb-4">Priorités</p>
          <ul className="grid gap-2">{priorites.map(p => <li key={p} className="flex gap-3 text-[15px]"><span className="text-terracotta">—</span>{p}</li>)}</ul>

          <p className="label mt-12 mb-4">Palette personnalisée</p>
          <div className="grid grid-cols-4 gap-2">
            {profil.palette.map(p => (
              <div key={p.c}><div className="aspect-[3/4] border border-stone" style={{ background: p.c }} /><p className="mt-2 text-[12px]">{p.n}<span className="block text-muted">{p.c}</span></p></div>
            ))}
          </div>
        </div>
        <div>
          <p className="label mb-4">Planche d’ambiance</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="row-span-2 rounded-t-[999px] overflow-hidden"><SceneStudio className="w-full h-full" /></div>
            {profil.ambiance.map(a => <div key={a} className="aspect-square overflow-hidden"><IllusPratique type={a} className="w-full h-full" /></div>)}
          </div>

          <p className="label mt-10 mb-4">Logiciels recommandés</p>
          <ol className="grid gap-4">
            {top.map(({ o, e }, k) => (
              <li key={o.id} className={`p-5 border ${k === 0 ? 'border-olive' : 'border-stone'}`}>
                <div className="flex items-center gap-3"><Monogramme o={o} taille="sm" />
                  <p className="flex-1 font-serif text-[22px] leading-tight">{o.logiciel} <em className="text-muted text-[16px]">{o.offre}</em></p>
                  <span className="text-[12px] text-muted">{e.ok}/{e.total}</span></div>
                <div className="mt-3"><Jauge {...e} /></div>
                <ul className="mt-3 grid gap-1">{e.raisons.filter(x => x.statut !== 'ok').slice(0, 3).map((x, j) => <li key={j} className="flex gap-2 text-[12px]"><PastilleStatut s={x.statut} />{x.texte}</li>)}
                  {e.raisons.every(x => x.statut === 'ok') && <li className="text-[12px] text-muted">Toutes vos préférences sont couvertes.</li>}</ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => aller('explorer')} className="btn btn-primary">Voir le classement complet <ArrowRight size={15} strokeWidth={1.4} /></button>
        <button type="button" onClick={telecharger} className="btn btn-ghost"><Download size={15} strokeWidth={1.3} /> Télécharger la carte</button>
        <button type="button" onClick={copier} className="btn btn-ghost"><Copy size={15} strokeWidth={1.3} /> Copier le résumé</button>
        <button type="button" onClick={recommencer} className="link"><RotateCcw size={14} strokeWidth={1.4} /> Recommencer</button>
      </div>
      <p className="mt-4 text-[13px] text-muted" aria-live="polite">{copie ?? 'Votre profil est enregistré sur cet appareil et vos préférences sont appliquées à l’explorateur.'}</p>
    </motion.section>
  );
}
