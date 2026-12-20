'use client';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CalendarCheck, Columns3, Heart, LayoutDashboard, Pencil, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { OFFRES, offreById } from '@/lib/data';
import { CITATIONS, ETAPES, STADES_STUDIO, etapeStudio } from '@/lib/guides';
import { useStore, Vue } from '@/lib/store';
import { SceneStudio } from '../illus/Scenes';
import { Monogramme, Prix, Reveal } from '../ui';
import StudioVivant, { ETAPE_PAR_OBJET } from '../StudioVivant';
import { PROFILS } from './Quiz';

function Souffle({ fait, total }: { fait: number; total: number }) {
  const r = 70, c = 2 * Math.PI * r, part = fait / total;
  return (
    <div className="relative w-[180px] h-[180px]">
      <svg viewBox="0 0 180 180" className="absolute inset-0 animate-breathe" aria-hidden="true">
        <circle cx="90" cy="90" r="84" fill="#EFE7DB" opacity=".6" />
        <circle cx="90" cy="90" r={r} fill="none" stroke="#DED8CF" strokeWidth="2" />
        <motion.circle cx="90" cy="90" r={r} fill="none" stroke="#454D3B" strokeWidth="2" strokeLinecap="round" transform="rotate(-90 90 90)"
          strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - part) }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="font-serif text-[48px] leading-none">{fait}<span className="text-[24px] text-muted">/{total}</span></span>
        <span className="text-[11px] text-muted mt-1">étapes</span>
      </div>
    </div>
  );
}

const SECTIONS = [
  { id: 'apercu', label: 'Vue d’ensemble', icone: LayoutDashboard },
  { id: 'logiciel', label: 'Mon logiciel', icone: Sparkles },
  { id: 'jalons', label: 'Prochains jalons', icone: CalendarCheck },
  { id: 'guides-perso', label: 'Mes guides', icone: BookOpen },
  { id: 'favoris', label: 'Favoris', icone: Heart },
  { id: 'comparaisons', label: 'Comparaison en cours', icone: Columns3 },
];

export default function Studio({ aller, ouvrirEtape, onFiche }: { aller: (v: Vue) => void; ouvrirEtape: (n: number) => void; onFiche: (id: string) => void }) {
  const { etat, maj, etapesFaites } = useStore();
  const stade = etapeStudio(etapesFaites);
  const prochaine = ETAPES.find(e => !etapesFaites.includes(e.num));
  const choisi = etat.choisi ? offreById(etat.choisi) : null;
  const favoris = etat.favoris.map(offreById).filter(Boolean) as typeof OFFRES;
  const comparees = etat.comparaison.map(offreById).filter(Boolean) as typeof OFFRES;
  const [citation, setCitation] = useState(CITATIONS[0]);
  const [edition, setEdition] = useState(false);
  useEffect(() => {
    const d = new Date(); const jour = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
    setCitation(CITATIONS[jour % CITATIONS.length]);
  }, []);
  const profil = etat.quiz ? PROFILS[etat.quiz.profil] : null;
  const reservationOk = etapesFaites.includes(6);

  return (
    <div className="wrap pt-[104px] grid lg:grid-cols-[220px_1fr] gap-10 xl:gap-16">
      {/* Barre latérale */}
      <aside className="hidden lg:block sticky top-[100px] self-start">
        <p className="label mb-5">Mon studio</p>
        <nav aria-label="Sections du tableau de bord">
          <ul className="grid gap-1 border-l border-stone">
            {SECTIONS.map(s => (
              <li key={s.id}><a href={`#${s.id}`} onClick={e => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }); }}
                className="flex items-center gap-3 py-2.5 pl-4 -ml-px border-l border-transparent hover:border-espresso text-[14px] text-muted hover:text-espresso transition-colors">
                <s.icone size={16} strokeWidth={1.1} />{s.label}</a></li>
            ))}
          </ul>
        </nav>
        <p className="mt-10 font-serif italic text-[19px] leading-snug text-muted">« {citation} »</p>
        <p className="mt-2 text-[11px] text-muted">La phrase du jour</p>
      </aside>

      <div className="min-w-0">
        <section id="apercu">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label">Tableau de bord</p>
              <h1 className="display t-1 mt-4">
                Bonjour,{' '}
                {edition ? (
                  <input autoFocus aria-label="Votre prénom" defaultValue={etat.prenom} onBlur={e => { maj(s => ({ ...s, prenom: e.target.value.trim() || 'Malak' })); setEdition(false); }}
                    onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }}
                    className="bg-transparent border-b border-taupe outline-none w-[6ch] italic" />
                ) : (
                  <button type="button" onClick={() => setEdition(true)} className="italic group inline-flex items-baseline gap-2" aria-label="Modifier votre prénom">
                    {etat.prenom}.<Pencil size={16} strokeWidth={1.2} className="opacity-0 group-hover:opacity-50 transition-opacity" />
                  </button>
                )}
              </h1>
              <p className="font-serif text-[clamp(26px,3vw,38px)] text-muted mt-2">Votre studio prend forme.</p>
            </div>
            <p className="lg:hidden font-serif italic text-[18px] text-muted max-w-[30ch]">« {citation} »</p>
          </div>

          <Reveal className="mt-10 h-[150px] md:h-[190px] overflow-hidden relative">
            <SceneStudio className="absolute inset-x-0 -top-[180%] w-full h-auto" />
          </Reveal>

          <div className="mt-6 grid xl:grid-cols-[1.6fr_1fr] gap-6">
            <div className="border border-stone min-w-0">
              <StudioVivant stade={stade} onChoisir={o => ouvrirEtape(ETAPE_PAR_OBJET[o])} />
            </div>

            <div className="grid gap-6 content-start">
              <div className="card p-6 flex items-center gap-6">
                <Souffle fait={etapesFaites.length} total={6} />
                <div>
                  <p className="label">Progression</p>
                  <p className="font-serif text-[24px] leading-tight mt-2">{STADES_STUDIO[stade - 1].titre}</p>
                  <p className="text-[13px] text-muted mt-1">{STADES_STUDIO[stade - 1].texte}</p>
                </div>
              </div>

              <div className="p-6 bg-olive text-ivory">
                <p className="label !text-ivory/70">Prochaine action</p>
                {prochaine ? (
                  <>
                    <p className="font-serif text-[30px] leading-tight mt-3">{prochaine.titre}</p>
                    <p className="text-[14px] text-ivory/80 mt-2">{prochaine.intention}</p>
                    <button type="button" onClick={() => ouvrirEtape(prochaine.num)} className="btn mt-6 bg-ivory text-espresso hover:bg-almond">
                      {etapesFaites.length ? 'Reprendre le parcours' : 'Commencer le parcours'} <ArrowRight size={15} strokeWidth={1.4} />
                    </button>
                  </>
                ) : (
                  <><p className="font-serif text-[30px] leading-tight mt-3">Votre studio est prêt.</p><p className="text-[14px] text-ivory/80 mt-2">Les six étapes sont terminées.</p></>
                )}
              </div>

              <div className="card p-6">
                <p className="label">Vérification de la réservation</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full ${reservationOk ? 'bg-sage' : 'bg-rose'}`} />
                  <p className="text-[15px]">{reservationOk ? 'Première réservation vérifiée' : 'Pas encore vérifiée'}</p>
                </div>
                {!reservationOk && <button type="button" onClick={() => ouvrirEtape(6)} className="link mt-4 !text-[13px]">Ouvrir le guide de vérification</button>}
              </div>
            </div>
          </div>
        </section>

        <section id="logiciel" className="mt-24 grid md:grid-cols-2 gap-6">
          <div className="card p-7">
            <p className="label">Mon logiciel</p>
            {choisi ? (
              <div className="mt-5">
                <div className="flex items-center gap-4"><Monogramme o={choisi} /><p className="font-serif text-[30px] leading-tight">{choisi.logiciel} <em className="text-muted text-[20px]">{choisi.offre}</em></p></div>
                <div className="mt-4"><Prix o={choisi} /></div>
                <button type="button" onClick={() => onFiche(choisi.id)} className="link mt-5">Voir la fiche</button>
              </div>
            ) : (
              <div className="mt-5"><p className="font-serif text-[26px] leading-tight">Pas encore choisi.</p><button type="button" onClick={() => aller('explorer')} className="link mt-4">Explorer les logiciels</button></div>
            )}
          </div>
          <div className="card p-7">
            <p className="label">L’ADN de mon studio</p>
            {profil ? (
              <div className="mt-5">
                <p className="font-serif text-[30px] leading-tight">{profil.nom}</p>
                <p className="text-[14px] text-muted mt-2 max-w-[40ch]">{profil.phrase}</p>
                <div className="flex gap-1.5 mt-4">{profil.palette.map(p => <span key={p.c} className="w-8 h-8 border border-stone" style={{ background: p.c }} title={p.n} />)}</div>
                <button type="button" onClick={() => aller('quiz')} className="link mt-5">Revoir ma carte</button>
              </div>
            ) : (
              <div className="mt-5"><p className="font-serif text-[26px] leading-tight">Six questions pour le découvrir.</p><button type="button" onClick={() => aller('quiz')} className="link mt-4">Commencer le questionnaire</button></div>
            )}
          </div>
        </section>

        <section id="jalons" className="mt-24">
          <h2 className="display t-3">Prochains <em>jalons</em></h2>
          <ol className="mt-8 grid sm:grid-cols-2 xl:grid-cols-3 gap-px bg-stone border border-stone">
            {ETAPES.map(e => {
              const faite = etapesFaites.includes(e.num);
              return (
                <li key={e.num} className={`bg-ivory p-6 ${faite ? 'opacity-55' : ''}`}>
                  <div className="flex justify-between items-baseline"><span className="font-serif text-[40px] leading-none text-sand">{String(e.num).padStart(2, '0')}</span>
                    <span className={`text-[11px] ${faite ? 'text-olive' : 'text-muted'}`}>{faite ? 'Terminé' : e.num === prochaine?.num ? 'À suivre' : 'À venir'}</span></div>
                  <p className="mt-3 text-[16px]">{e.titre}</p>
                  <button type="button" onClick={() => ouvrirEtape(e.num)} className="link !text-[12px] mt-3">{faite ? 'Revoir' : 'Ouvrir'}</button>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="guides-perso" className="mt-24">
          <h2 className="display t-3">Mes <em>guides</em></h2>
          <p className="mt-3 text-muted text-[15px]">{choisi ? `Adaptés à ${choisi.logiciel} dès que le logiciel pilote sera validé.` : 'Ils s’adapteront au logiciel que vous choisirez.'}</p>
          <ul className="mt-6 divide-y divide-stone border-y border-stone">
            {ETAPES.slice(0, 4).map(e => (
              <li key={e.num}><button type="button" onClick={() => ouvrirEtape(e.num)} className="w-full py-4 flex items-center justify-between gap-4 text-left group">
                <span><span className="text-[15px]">{e.titre}</span><span className="block text-[12px] text-muted">{e.instructions.length} gestes · {e.checklist.length} vérifications</span></span>
                <ArrowRight size={15} strokeWidth={1.3} className="transition-transform duration-500 group-hover:translate-x-1" /></button></li>
            ))}
          </ul>
        </section>

        <section id="favoris" className="mt-24">
          <h2 className="display t-3">Mes <em>favoris</em></h2>
          {favoris.length ? (
            <ul className="mt-6 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {favoris.map(o => (
                <li key={o.id} className="card p-5 flex items-center gap-4"><Monogramme o={o} taille="sm" />
                  <span className="flex-1"><span className="block text-[15px]">{o.logiciel}</span><span className="text-[12px] text-muted">{o.offre}</span></span>
                  <button type="button" onClick={() => onFiche(o.id)} className="link !text-[12px]">Fiche</button></li>
              ))}
            </ul>
          ) : <p className="mt-4 text-muted text-[15px]">Touchez le cœur d’une offre dans l’explorateur pour la retrouver ici.</p>}
        </section>

        <section id="comparaisons" className="mt-24">
          <h2 className="display t-3">Comparaison <em>en cours</em></h2>
          {comparees.length ? (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2">{comparees.map(o => <Monogramme key={o.id} o={o} taille="sm" />)}</div>
              <span className="text-[14px]">{comparees.map(o => `${o.logiciel} ${o.offre}`).join(' · ')}</span>
              <a href="#comparer" className="link">Ouvrir la comparaison</a>
            </div>
          ) : <p className="mt-4 text-muted text-[15px]">Aucune comparaison enregistrée pour l’instant.</p>}
        </section>
      </div>
    </div>
  );
}
