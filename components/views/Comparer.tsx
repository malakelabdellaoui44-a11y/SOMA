'use client';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Fragment, ReactNode, useMemo, useState } from 'react';
import { CRITERES, OFFRES, Offre, dateFr } from '@/lib/data';
import { EXPLICATION_CLASSEMENT, aDesPrefs, classer } from '@/lib/engine';
import { MAX_COMPARAISON, useStore } from '@/lib/store';
import { Jauge, Legende, Monogramme, Pastille, PastilleStatut, Prix, Reveal, TitreRevele } from '../ui';
import { CaseComparer } from './Explorer';

type Ligne = { label: string; cle: (o: Offre) => string; rendu: (o: Offre) => ReactNode };
type Groupe = { titre: string; lignes: Ligne[] };

const texte = (s: string) => <span className="text-[14px]">{s}</span>;
const liste = (l: string[], couleur: string) => <ul className="grid gap-1.5 text-[13px]">{l.map(x => <li key={x} className="flex gap-2"><span className={couleur}>—</span>{x}</li>)}</ul>;

const GROUPES: Groupe[] = [
  {
    titre: 'Tarifs', lignes: [
      { label: 'Prix mensuel', cle: o => `${o.prix}${o.prixStatut}`, rendu: o => <Prix o={o} /> },
      { label: 'Facturation', cle: o => o.facturation, rendu: o => texte(o.facturation) },
      { label: 'Mise en service', cle: o => o.miseEnService, rendu: o => texte(o.miseEnService) },
      { label: 'Options de paiement et frais', cle: o => o.fraisPaiement, rendu: o => texte(o.fraisPaiement) },
      { label: 'Essai', cle: o => o.essai, rendu: o => texte(o.essai) },
    ],
  },
  { titre: 'Fonctions', lignes: CRITERES.map(c => ({ label: c.label, cle: (o: Offre) => o.crit[c.key], rendu: (o: Offre) => <Pastille v={o.crit[c.key]} avecTexte /> })) },
  {
    titre: 'En pratique', lignes: [
      { label: 'Avantages', cle: o => o.avantages.join(), rendu: o => liste(o.avantages, 'text-olive') },
      { label: 'Limites', cle: o => o.limites.join(), rendu: o => liste(o.limites, 'text-terracotta') },
      { label: 'Assistance', cle: o => o.support, rendu: o => texte(o.support) },
      { label: 'Facilité de mise en place', cle: o => o.miseEnPlace, rendu: o => texte(o.miseEnPlace) },
    ],
  },
  {
    titre: 'Vérification', lignes: [
      { label: 'Sources', cle: o => o.sources.map(s => s.url).join(), rendu: o => <ul className="grid gap-1 text-[13px]">{o.sources.map(s => <li key={s.url}><a className="link !font-normal !text-[13px]" href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a></li>)}</ul> },
      { label: 'Vérifié le', cle: o => o.verif, rendu: o => texte(dateFr(o.verif)) },
    ],
  },
];

export default function Comparer({ onFiche }: { onFiche: (o: Offre) => void }) {
  const { etat, basculerComparaison } = useStore();
  const [masquerIdentiques, setMasquerIdentiques] = useState(false);
  const choisies = etat.comparaison.map(id => OFFRES.find(o => o.id === id)!).filter(Boolean);
  const p = etat.prefs;
  const avecPrefs = aDesPrefs(p);
  const reco = useMemo(() => classer(choisies, p), [choisies, p]);
  const cols = `minmax(180px,0.9fr) repeat(${Math.max(choisies.length, 1)}, minmax(0,1fr))`;

  return (
    <div className="wrap pt-[128px]">
      <header className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end">
        <div>
          <p className="label">Comparer · jusqu’à {MAX_COMPARAISON} offres</p>
          <TitreRevele className="display t-1 mt-5" lignes={['Trouvez votre', <em key="e">équilibre.</em>]} />
        </div>
        <Reveal delay={0.3}><p className="text-[17px] text-muted max-w-[46ch]">Le logiciel qui s’adapte à votre façon d’enseigner. Les différences sont mises en avant ; une information inconnue n’est jamais confondue avec une fonction absente.</p></Reveal>
      </header>

      {choisies.length < 2 ? (
        <section className="mt-14">
          <p className="font-serif text-[30px]">{choisies.length === 0 ? 'Choisissez deux offres ou plus.' : 'Encore une offre, et la comparaison s’ouvre.'}</p>
          <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {OFFRES.map(o => (
              <li key={o.id} className="card px-5 py-4 flex items-center gap-4">
                <Monogramme o={o} taille="sm" />
                <span className="flex-1 text-[14px]"><span className="font-semibold">{o.logiciel}</span> <span className="text-muted">· {o.offre}</span></span>
                <CaseComparer id={o.id} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <>
          <div className="mt-12 flex flex-wrap justify-between items-center gap-4">
            <Legende />
            <label className="inline-flex items-center gap-2 text-[13px] cursor-pointer"><input type="checkbox" className="check" checked={masquerIdentiques} onChange={e => setMasquerIdentiques(e.target.checked)} />Masquer les critères identiques</label>
          </div>

          <div className="mt-6 overflow-x-auto border-t border-stone" role="table" aria-label="Comparaison des offres">
            <div className="w-full" style={{ minWidth: 200 + choisies.length * 220 }}>
              {/* En-têtes collants */}
              <div className="grid sticky top-[72px] z-20 bg-ivory/95 backdrop-blur-sm border-b border-stone" style={{ gridTemplateColumns: cols }} role="row">
                <div className="p-4 label self-end" role="columnheader">Critère</div>
                {choisies.map(o => (
                  <div key={o.id} className="p-4 border-l border-stone" role="columnheader">
                    <div className="flex justify-between items-start gap-2">
                      <Monogramme o={o} taille="sm" />
                      <button type="button" onClick={() => basculerComparaison(o.id)} className="w-8 h-8 grid place-content-center text-muted hover:text-espresso" aria-label={`Retirer ${o.logiciel} ${o.offre}`}><X size={15} strokeWidth={1.3} /></button>
                    </div>
                    <p className="mt-3 font-serif text-[24px] leading-tight">{o.logiciel}</p>
                    <p className="text-[12px] text-muted">{o.offre}</p>
                    <button type="button" onClick={() => onFiche(o)} className="link !text-[12px] mt-2">Voir la fiche</button>
                  </div>
                ))}
              </div>
              {GROUPES.map(g => {
                const lignes = g.lignes.filter(l => !masquerIdentiques || new Set(choisies.map(l.cle)).size > 1);
                if (!lignes.length) return null;
                return (
                  <Fragment key={g.titre}>
                    <div className="px-4 pt-10 pb-3 label text-espresso" role="row"><span role="rowheader">{g.titre}</span></div>
                    {lignes.map(l => {
                      const diff = new Set(choisies.map(l.cle)).size > 1;
                      return (
                        <div key={l.label} role="row" className={`grid border-b border-stone transition-colors ${diff ? 'bg-porcelain' : ''}`} style={{ gridTemplateColumns: cols }}>
                          <div role="rowheader" className="p-4 text-[14px] flex items-start gap-2">
                            {diff && <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-terracotta flex-none" title="Les offres diffèrent" />}
                            <span className={diff ? 'font-semibold' : 'text-muted'}>{l.label}</span>
                          </div>
                          {choisies.map(o => <div key={o.id} role="cell" className="p-4 border-l border-stone">{l.rendu(o)}</div>)}
                        </div>
                      );
                    })}
                  </Fragment>
                );
              })}
            </div>
          </div>
          <p className="mt-3 text-[12px] text-muted inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-terracotta" /> Ligne où les offres diffèrent</p>

          {/* Recommandation éditoriale */}
          <section className="mt-28 grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <div>
              <p className="label">Recommandation</p>
              <h2 className="display t-2 mt-4">Pourquoi ce logiciel <em>vous correspond.</em></h2>
              <p className="mt-5 text-muted">{avecPrefs ? EXPLICATION_CLASSEMENT : 'Indiquez vos préférences pour obtenir une recommandation expliquée.'}</p>
              {!avecPrefs && <div className="mt-8 flex flex-wrap gap-4"><a href="#explorer" className="btn btn-primary">Indiquer mes préférences</a><a href="#quiz" className="link">Passer le questionnaire</a></div>}
            </div>
            {avecPrefs && (
              <ol className="grid gap-5">
                {reco.map(({ o, e }, i) => (
                  <motion.li key={o.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}
                    className={`p-6 md:p-8 border ${i === 0 ? 'border-olive bg-porcelain' : 'border-stone'}`}>
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex gap-4 items-center">
                        <span className="font-serif text-[54px] leading-[.8] text-sand">{i + 1}</span>
                        <div><p className="font-serif text-[28px] leading-tight">{o.logiciel} <em className="text-muted text-[20px]">{o.offre}</em></p>
                          <p className="text-[13px] text-muted">{e.ok} sur {e.total} préférences couvertes{e.verifier ? ` · ${e.verifier} à vérifier` : ''}{e.manque ? ` · ${e.manque} non couverte${e.manque > 1 ? 's' : ''}` : ''}</p></div>
                      </div>
                      {i === 0 && <span className="label !text-olive whitespace-nowrap">Notre choix</span>}
                    </div>
                    <div className="mt-4"><Jauge {...e} /></div>
                    <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      {e.raisons.map((r, j) => <li key={j} className="flex gap-2.5 items-start text-[13px]"><PastilleStatut s={r.statut} />{r.texte}</li>)}
                    </ul>
                  </motion.li>
                ))}
              </ol>
            )}
          </section>
        </>
      )}
    </div>
  );
}
