'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Heart, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CIBLES, CRITERES, CritKey, OFFRES, Offre, critLabel, dateFr } from '@/lib/data';
import { Cible, EXPLICATION_CLASSEMENT, Evaluation, LIBELLE_CIBLE, LIBELLE_MEMBRES, Membres, PREFS_VIDES, aDesPrefs, classer } from '@/lib/engine';
import { MAX_COMPARAISON, useStore } from '@/lib/store';
import { Jauge, Legende, Monogramme, Pastille, PastilleStatut, Prix, Reveal, TitreRevele } from '../ui';

const BESOINS_PRINCIPAUX: CritKey[] = ['reservation', 'paiement', 'reconduit', 'trimestre', 'widget', 'app', 'multiProfs'];
const BESOINS_PLUS: CritKey[] = ['hebdo', 'attente', 'visio', 'replay', 'factures', 'export'];
const COURT = Object.fromEntries(CRITERES.map(c => [c.key, c.court])) as Record<CritKey, string>;
const BUDGETS = [{ v: '', l: 'Tous les budgets' }, { v: '0', l: 'Gratuit' }, { v: '35', l: 'Jusqu’à 35 €' }, { v: '60', l: 'Jusqu’à 60 €' }, { v: '100', l: 'Jusqu’à 100 €' }];

function Menu({ label, valeur, children }: { label: string; valeur: string; children: (fermer: () => void) => React.ReactNode }) {
  const [ouvert, setOuvert] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOuvert(false); };
    document.addEventListener('mousedown', f); return () => document.removeEventListener('mousedown', f);
  }, []);
  return (
    <div ref={ref} className="relative" onKeyDown={e => { if (e.key === 'Escape') setOuvert(false); }}>
      <button type="button" onClick={() => setOuvert(o => !o)} aria-expanded={ouvert}
        className="h-12 px-4 min-w-[180px] w-full flex items-center justify-between gap-3 border border-stone bg-porcelain text-left hover:border-taupe transition-colors">
        <span><span className="block label !text-[9px] !tracking-[.2em]">{label}</span><span className="text-[14px]">{valeur}</span></span>
        <ChevronDown size={15} strokeWidth={1.3} className={`transition-transform duration-500 ${ouvert ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {ouvert && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
            className="absolute z-30 left-0 mt-1 min-w-full w-max max-w-[320px] bg-porcelain border border-stone shadow-[0_20px_50px_-30px_rgba(57,46,40,.4)] py-2">
            {children(() => setOuvert(false))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Option({ actif, onClick, children }: { actif: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={`w-full text-left px-4 py-2.5 text-[14px] flex items-center gap-3 hover:bg-almond transition-colors ${actif ? 'font-semibold' : ''}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${actif ? 'bg-olive' : 'bg-transparent'}`} />{children}
    </button>
  );
}

export function Filtres() {
  const { etat, setPrefs, maj } = useStore();
  const p = etat.prefs;
  const basculer = (k: CritKey) => setPrefs({ ...p, besoins: p.besoins.includes(k) ? p.besoins.filter(x => x !== k) : [...p.besoins, k] });
  const puces: { cle: string; label: string; retirer: () => void }[] = [
    ...(p.budget !== null ? [{ cle: 'b', label: p.budget === 0 ? 'Gratuit' : `Budget ≤ ${p.budget} €`, retirer: () => setPrefs({ ...p, budget: null }) }] : []),
    ...(p.cible ? [{ cle: 'c', label: LIBELLE_CIBLE[p.cible], retirer: () => setPrefs({ ...p, cible: null }) }] : []),
    ...(p.membres ? [{ cle: 'm', label: LIBELLE_MEMBRES[p.membres], retirer: () => setPrefs({ ...p, membres: null }) }] : []),
    ...p.besoins.map(k => ({ cle: k, label: COURT[k], retirer: () => basculer(k) })),
  ];

  return (
    <div>
      <div className="grid sm:grid-cols-3 gap-3">
        <Menu label="Budget mensuel" valeur={BUDGETS.find(b => b.v === (p.budget === null ? '' : String(p.budget)))?.l ?? `≤ ${p.budget} €`}>
          {f => BUDGETS.map(b => <Option key={b.v} actif={(p.budget === null ? '' : String(p.budget)) === b.v} onClick={() => { setPrefs({ ...p, budget: b.v === '' ? null : Number(b.v) }); f(); }}>{b.l}</Option>)}
        </Menu>
        <Menu label="Type de studio" valeur={p.cible ? LIBELLE_CIBLE[p.cible] : 'Tous'}>
          {f => [<Option key="t" actif={!p.cible} onClick={() => { setPrefs({ ...p, cible: null }); f(); }}>Tous</Option>,
            ...(Object.keys(LIBELLE_CIBLE) as Cible[]).map(c => <Option key={c} actif={p.cible === c} onClick={() => { setPrefs({ ...p, cible: c }); f(); }}>{LIBELLE_CIBLE[c]}</Option>)]}
        </Menu>
        <Menu label="Nombre de membres" valeur={p.membres ? LIBELLE_MEMBRES[p.membres] : 'Peu importe'}>
          {f => [<Option key="t" actif={!p.membres} onClick={() => { setPrefs({ ...p, membres: null }); f(); }}>Peu importe</Option>,
            ...(Object.keys(LIBELLE_MEMBRES) as Membres[]).map(m => <Option key={m} actif={p.membres === m} onClick={() => { setPrefs({ ...p, membres: m }); f(); }}>{LIBELLE_MEMBRES[m]}</Option>)]}
        </Menu>
      </div>
      <fieldset className="mt-5">
        <legend className="label mb-3">Fonctions indispensables</legend>
        <div className="flex flex-wrap gap-2">
          {[...BESOINS_PRINCIPAUX, ...BESOINS_PLUS].map(k => {
            const on = p.besoins.includes(k);
            return (
              <label key={k} className={`cursor-pointer inline-flex items-center gap-2 h-10 px-3.5 border text-[13px] transition-all duration-300 ${on ? 'border-olive bg-olive/[.06]' : 'border-stone bg-porcelain hover:border-taupe'}`}>
                <input type="checkbox" className="check" checked={on} onChange={() => basculer(k)} />{COURT[k]}
              </label>
            );
          })}
        </div>
      </fieldset>
      <AnimatePresence initial={false}>
        {puces.length > 0 && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="flex flex-wrap gap-2 items-center pt-5">
              <span className="text-[12px] text-muted mr-1">Actifs :</span>
              <AnimatePresence>
                {puces.map(c => (
                  <motion.button key={c.cle} layout initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}
                    type="button" onClick={c.retirer} className="chip hover:border-taupe" aria-label={`Retirer le filtre ${c.label}`}>
                    {c.label}<X size={12} strokeWidth={1.5} />
                  </motion.button>
                ))}
              </AnimatePresence>
              <button type="button" onClick={() => maj(e => ({ ...e, prefs: PREFS_VIDES }))} className="link !text-[12px] ml-2">Tout effacer</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Coeur({ id }: { id: string }) {
  const { etat, basculerFavori } = useStore();
  const on = etat.favoris.includes(id);
  return (
    <motion.button type="button" whileTap={{ scale: 0.8 }} onClick={() => basculerFavori(id)} aria-pressed={on}
      aria-label={on ? 'Retirer des favoris' : 'Ajouter aux favoris'} className="w-10 h-10 grid place-content-center -m-2">
      <motion.span animate={{ scale: on ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.5 }}>
        <Heart size={18} strokeWidth={1.2} className={`transition-colors duration-500 ${on ? 'fill-rose stroke-terracotta' : 'stroke-espresso'}`} />
      </motion.span>
    </motion.button>
  );
}

export function CaseComparer({ id }: { id: string }) {
  const { etat, basculerComparaison } = useStore();
  const on = etat.comparaison.includes(id);
  const plein = !on && etat.comparaison.length >= MAX_COMPARAISON;
  return (
    <label className={`inline-flex items-center gap-2 text-[13px] ${plein ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'}`} title={plein ? `${MAX_COMPARAISON} offres au maximum` : undefined}>
      <input type="checkbox" className="check" checked={on} disabled={plein} onChange={() => basculerComparaison(id)} />Comparer
    </label>
  );
}

function Raisons({ e }: { e: Evaluation }) {
  const ordre = { manque: 0, partiel: 1, verifier: 2, ok: 3 };
  return (
    <ul className="grid gap-1.5">
      {[...e.raisons].sort((a, b) => ordre[a.statut] - ordre[b.statut]).map((r, i) => (
        <li key={i} className="flex gap-2.5 items-start text-[13px]"><PastilleStatut s={r.statut} /><span>{r.texte}</span></li>
      ))}
    </ul>
  );
}

function Resume({ e }: { e: Evaluation }) {
  return (
    <p className="text-[13px]">
      <span className="font-semibold">{e.ok} sur {e.total} préférences</span>
      <span className="text-muted">{e.partiel ? ` · ${e.partiel} sur forfait supérieur` : ''}{e.verifier ? ` · ${e.verifier} à vérifier` : ''}{e.manque ? ` · ${e.manque} non couverte${e.manque > 1 ? 's' : ''}` : ''}</span>
    </p>
  );
}

function CarteOffre({ o, e, rang, avecPrefs, onFiche, liste }: { o: Offre; e: Evaluation; rang: number; avecPrefs: boolean; onFiche: () => void; liste: boolean }) {
  const cles: CritKey[] = ['reservation', 'paiement', 'reconduit', 'trimestre'];
  if (liste) {
    return (
      <div className="card px-5 py-4 grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1.3fr_1fr_1fr_auto] items-center gap-x-6 gap-y-3 hover:border-taupe transition-colors">
        <Monogramme o={o} />
        <div className="min-w-0">
          <p className="font-serif text-[24px] leading-tight">{o.logiciel} <span className="text-[15px] text-muted font-sans">· {o.offre}</span></p>
          <p className="text-[12px] text-muted">{CIBLES[o.cible]}</p>
        </div>
        <div className="hidden md:flex gap-3">{cles.map(k => <span key={k} title={critLabel(k)}><Pastille v={o.crit[k]} /></span>)}</div>
        <div className="hidden md:block">{avecPrefs ? <><Resume e={e} /><div className="mt-2"><Jauge {...e} /></div></> : <Prix o={o} />}</div>
        <div className="flex items-center gap-5 col-span-3 md:col-span-1 justify-between">
          <span className="md:hidden"><Prix o={o} /></span>
          <CaseComparer id={o.id} /><Coeur id={o.id} />
          <button type="button" onClick={onFiche} className="link">Découvrir</button>
        </div>
      </div>
    );
  }
  return (
    <article className="group card p-6 md:p-7 flex flex-col h-full transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_28px_60px_-36px_rgba(57,46,40,.45)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Monogramme o={o} />
          {avecPrefs && <span className="label !text-[10px]">N° {rang}</span>}
        </div>
        <Coeur id={o.id} />
      </div>
      <h3 className="mt-6 font-serif text-[34px] leading-[1.02]">{o.logiciel}</h3>
      <p className="text-[13px] text-muted">Forfait {o.offre} · {CIBLES[o.cible]}</p>
      <div className="mt-5"><Prix o={o} /></div>
      <p className="mt-5 text-[14px] text-muted leading-relaxed">{o.description}</p>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
        {cles.map(k => <li key={k} className="flex items-center gap-2 text-[13px]"><Pastille v={o.crit[k]} />{COURT[k]}</li>)}
      </ul>
      {/* Révélé au survol, toujours lisible au clavier et sur mobile */}
      <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr] transition-[grid-template-rows] duration-700">
        <div className="overflow-hidden">
          <ul className="mt-5 pt-4 border-t border-stone grid gap-1 text-[13px]">
            {o.avantages.slice(0, 2).map(a => <li key={a} className="flex gap-2"><span className="text-olive">—</span>{a}</li>)}
          </ul>
        </div>
      </div>
      {avecPrefs && (
        <div className="mt-6 pt-5 border-t border-stone">
          <Resume e={e} />
          <div className="mt-2.5"><Jauge {...e} /></div>
          <details className="mt-3 group/d">
            <summary className="text-[13px] cursor-pointer list-none inline-flex items-center gap-1.5 font-semibold">Pourquoi ce rang <ChevronDown size={13} className="transition-transform duration-500 group-open/d:rotate-180" /></summary>
            <div className="mt-3"><Raisons e={e} /></div>
          </details>
        </div>
      )}
      <div className="mt-auto pt-7 flex items-center justify-between gap-4">
        <CaseComparer id={o.id} />
        <button type="button" onClick={onFiche} className="btn btn-ghost !min-h-[42px]">Découvrir <ArrowRight size={14} strokeWidth={1.4} /></button>
      </div>
    </article>
  );
}

export function FicheOffre({ o, fermer }: { o: Offre | null; fermer: () => void }) {
  const { etat, choisir } = useStore();
  useEffect(() => {
    if (!o) return;
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') fermer(); };
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f);
  }, [o, fermer]);
  return (
    <AnimatePresence>
      {o && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-espresso/25" onClick={fermer} />
          <motion.aside role="dialog" aria-modal="true" aria-labelledby="titre-fiche"
            className="absolute right-0 top-0 h-full w-full max-w-[560px] bg-ivory border-l border-stone overflow-y-auto"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <div className="p-7 md:p-10">
              <div className="flex justify-between items-start">
                <Monogramme o={o} taille="lg" />
                <button type="button" onClick={fermer} className="w-10 h-10 grid place-content-center border border-stone" aria-label="Fermer la fiche" autoFocus><X size={18} strokeWidth={1.2} /></button>
              </div>
              <p className="label mt-8">{o.editeur} · {o.pays}</p>
              <h2 id="titre-fiche" className="display text-[52px] mt-3">{o.logiciel} <em className="text-muted">{o.offre}</em></h2>
              <div className="mt-5"><Prix o={o} grand /></div>
              <p className="mt-6 text-[16px] text-muted">{o.description}</p>
              {o.prixNote && o.prixStatut !== 'public' && <p className="mt-4 text-[13px] border-l-2 border-terracotta pl-3">{o.prixNote}</p>}

              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={() => choisir(etat.choisi === o.id ? null : o.id)}>
                  {etat.choisi === o.id ? 'Votre logiciel ✓' : 'Choisir ce logiciel'}
                </button>
                <CaseComparer id={o.id} />
              </div>

              <h3 className="label mt-12 mb-4">Fonctions</h3>
              <ul className="divide-y divide-stone border-y border-stone">
                {CRITERES.map(c => <li key={c.key} className="py-2.5 flex justify-between gap-4 text-[14px]"><span>{c.label}</span><Pastille v={o.crit[c.key]} avecTexte /></li>)}
              </ul>
              <div className="mt-4"><Legende /></div>

              <div className="mt-12 grid sm:grid-cols-2 gap-8">
                <div><h3 className="label mb-3">Avantages</h3><ul className="grid gap-2 text-[14px]">{o.avantages.map(a => <li key={a} className="flex gap-2"><span className="text-olive">—</span>{a}</li>)}</ul></div>
                <div><h3 className="label mb-3">Limites</h3><ul className="grid gap-2 text-[14px]">{o.limites.map(a => <li key={a} className="flex gap-2"><span className="text-terracotta">—</span>{a}</li>)}</ul></div>
              </div>

              <h3 className="label mt-12 mb-4">Conditions</h3>
              <dl className="grid gap-3 text-[14px]">
                {[['Facturation', o.facturation], ['Mise en service', o.miseEnService], ['Frais sur les paiements', o.fraisPaiement], ['Essai', o.essai], ['Professeurs', o.profs], ['Assistance', o.support], ['Prise en main', o.miseEnPlace]].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[150px_1fr] gap-4"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>

              <h3 className="label mt-12 mb-3">Sources</h3>
              <ul className="grid gap-1.5 text-[14px]">{o.sources.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label} ↗</a></li>)}</ul>
              <p className="mt-3 text-[13px] text-muted">Vérifié le {dateFr(o.verif)}</p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Plateau() {
  const { etat, basculerComparaison } = useStore();
  const choisies = etat.comparaison.map(id => OFFRES.find(o => o.id === id)!).filter(Boolean);
  return (
    <AnimatePresence>
      {choisies.length > 0 && (
        <motion.div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <div className="pointer-events-auto mx-auto max-w-[760px] bg-espresso text-ivory px-4 sm:px-6 py-3 flex items-center gap-4 shadow-[0_30px_60px_-25px_rgba(40,40,35,.6)]">
            <span className="label !text-ivory/70 hidden sm:inline">Comparaison</span>
            <div className="flex -space-x-2 flex-1">
              {choisies.map(o => (
                <button key={o.id} type="button" onClick={() => basculerComparaison(o.id)} className="w-9 h-9 rounded-full bg-ivory text-espresso border border-espresso font-serif italic text-[14px] hover:-translate-y-0.5 transition-transform" title={`Retirer ${o.logiciel} ${o.offre}`} aria-label={`Retirer ${o.logiciel} ${o.offre} de la comparaison`}>{o.monogramme}</button>
              ))}
              {Array.from({ length: MAX_COMPARAISON - choisies.length }).map((_, i) => <span key={i} className="w-9 h-9 rounded-full border border-dashed border-ivory/30" aria-hidden="true" />)}
            </div>
            <span className="text-[13px] text-ivory/70 hidden md:inline">{choisies.length} sur {MAX_COMPARAISON}</span>
            <a href="#comparer" className={`btn !min-h-[40px] bg-ivory text-espresso hover:bg-almond ${choisies.length < 2 ? 'opacity-60' : ''}`}>
              {choisies.length < 2 ? 'Ajoutez une offre' : `Comparer (${choisies.length})`}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Explorer({ onFiche }: { onFiche: (o: Offre) => void }) {
  const { etat, maj } = useStore();
  const [masquer, setMasquer] = useState(false);
  const [filtresMobile, setFiltresMobile] = useState(false);
  const p = etat.prefs;
  const avecPrefs = aDesPrefs(p);
  const classes = useMemo(() => classer(OFFRES, p), [p]);
  const visibles = masquer && avecPrefs ? classes.filter(c => c.e.manque === 0) : classes;
  const liste = etat.vue === 'liste';

  return (
    <div className="wrap pt-[128px]">
      <header className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end">
        <div>
          <p className="label">Explorer · {OFFRES.length} offres, {new Set(OFFRES.map(o => o.logiciel)).size} logiciels</p>
          <TitreRevele className="display t-1 mt-5" lignes={['Des outils', <em key="e">choisis avec soin.</em>]} />
        </div>
        <Reveal delay={0.3}><p className="text-[17px] text-muted max-w-[46ch]">Le logiciel qui s’adapte à votre façon d’enseigner. Toutes les offres sont visibles d’emblée ; vos préférences les classent et expliquent chaque rang.</p></Reveal>
      </header>

      <section className="mt-14 border-y border-stone py-7">
        <button type="button" className="md:hidden btn btn-ghost w-full justify-center mb-2" onClick={() => setFiltresMobile(f => !f)} aria-expanded={filtresMobile}>
          <SlidersHorizontal size={15} strokeWidth={1.3} /> {filtresMobile ? 'Masquer les filtres' : 'Afficher les filtres'}
        </button>
        <div className={`${filtresMobile ? 'block' : 'hidden'} md:block`}><Filtres /></div>
      </section>

      <div className="mt-8 flex flex-wrap justify-between items-center gap-5">
        <div className="max-w-[70ch]">
          <p className="font-semibold text-[15px]">{visibles.length} offre{visibles.length > 1 ? 's' : ''}{visibles.length < classes.length ? ` sur ${classes.length}` : ''}</p>
          <p className="text-[13px] text-muted">{avecPrefs ? EXPLICATION_CLASSEMENT : 'Sans préférence : offres triées par prix croissant, tarifs sur devis à la fin.'}</p>
        </div>
        <div className="flex items-center gap-5">
          {avecPrefs && <label className="inline-flex items-center gap-2 text-[13px] cursor-pointer"><input type="checkbox" className="check" checked={masquer} onChange={e => setMasquer(e.target.checked)} />Masquer les offres incompatibles</label>}
          <div className="flex border border-stone" role="group" aria-label="Affichage">
            <button type="button" onClick={() => maj(e => ({ ...e, vue: 'grille' }))} aria-pressed={!liste} className={`w-11 h-11 grid place-content-center ${!liste ? 'bg-espresso text-ivory' : 'bg-porcelain'}`} aria-label="Grille"><LayoutGrid size={16} strokeWidth={1.2} /></button>
            <button type="button" onClick={() => maj(e => ({ ...e, vue: 'liste' }))} aria-pressed={liste} className={`w-11 h-11 grid place-content-center ${liste ? 'bg-espresso text-ivory' : 'bg-porcelain'}`} aria-label="Liste"><List size={16} strokeWidth={1.2} /></button>
          </div>
        </div>
      </div>
      <div className="mt-4"><Legende /></div>

      <motion.div layout className={`mt-8 grid gap-5 ${liste ? '' : 'sm:grid-cols-2 xl:grid-cols-3'}`}>
        <AnimatePresence mode="popLayout">
          {visibles.map(({ o, e }, i) => (
            <motion.div key={o.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: 0.6, delay: Math.min(i * 0.05, .3), ease: [0.22, 1, 0.36, 1] }}>
              <CarteOffre o={o} e={e} rang={i + 1} avecPrefs={avecPrefs} onFiche={() => onFiche(o)} liste={liste} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {visibles.length === 0 && <p className="mt-10 text-muted">Aucune offre ne couvre toutes vos préférences. Décochez « Masquer les offres incompatibles » pour voir les plus proches.</p>}

      <p className="mt-16 text-[13px] text-muted max-w-[80ch]">
        Données relevées le 19 décembre 2026 sur les sites des éditeurs et des annuaires. « Non vérifié » signifie que l’information n’a pas été trouvée : ce n’est pas une absence. Les monogrammes remplacent les logos officiels, qui ne sont pas reproduits.
      </p>
    </div>
  );
}
