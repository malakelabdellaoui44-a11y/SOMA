'use client';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { OFFRES, CIBLES } from '@/lib/data';
import { ETAPES, STADES_STUDIO, etapeStudio } from '@/lib/guides';
import { useStore, Vue } from '@/lib/store';
import { SceneAccueil, SceneDetail, SceneStudio, IllusPratique } from '../illus/Scenes';
import { EnTeteSection, Monogramme, Pastille, Prix, Reveal, TitreRevele } from '../ui';
import StudioVivant, { ETAPE_PAR_OBJET } from '../StudioVivant';

export default function Accueil({ aller, ouvrirEtape }: { aller: (v: Vue) => void; ouvrirEtape: (n: number) => void }) {
  const { etat, etapesFaites } = useStore();
  const stade = etapeStudio(etapesFaites);
  const apercu = [...OFFRES].filter(o => o.prix !== null).sort((a, b) => (a.prix ?? 0) - (b.prix ?? 0)).slice(1, 4);

  return (
    <>
      {/* HERO */}
      <section className="wrap pt-[104px] md:pt-[120px] grid lg:grid-cols-[45fr_55fr] gap-10 lg:gap-16 items-end min-h-[100svh] pb-12">
        <div className="pb-4 lg:pb-16">
          <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>Pensé pour les studios indépendants</motion.p>
          <TitreRevele className="display t-hero mt-6" lignes={['Votre studio,', <em key="e">à votre rythme.</em>]} />
          <Reveal delay={0.5}>
            <p className="mt-8 text-[17px] md:text-[18px] text-muted max-w-[44ch]">Découvrez les outils qui vous correspondent et donnez vie à votre studio, de la première décision à la première réservation.</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#explorer" className="btn btn-primary">Explorer les logiciels <ArrowRight size={16} strokeWidth={1.4} /></a>
              <a href="#quiz" className="link">Trouver mon logiciel idéal <ArrowUpRight size={15} strokeWidth={1.4} /></a>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <motion.div className="relative aspect-[4/5] max-h-[78svh] w-full rounded-t-[999px] overflow-hidden img-zoom"
            initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
            <SceneStudio className="absolute inset-0 w-full h-full" />
          </motion.div>
          <p className="absolute -left-2 lg:-left-10 bottom-24 [writing-mode:vertical-rl] rotate-180 label !text-[10px]">01 / L’art de commencer.</p>

          {/* Panneau flottant : aperçu réel du comparateur */}
          <motion.div className="absolute -bottom-6 left-4 right-4 sm:left-auto sm:-right-2 lg:-left-16 lg:right-auto sm:w-[340px] bg-porcelain/96 border border-stone p-5 shadow-[0_24px_60px_-30px_rgba(57,46,40,.35)]"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1 }}>
            <div className="flex justify-between items-baseline">
              <p className="label !text-[10px]">Aperçu du comparateur</p>
              <span className="text-[11px] text-muted">Données au 19 déc. 2026</span>
            </div>
            <ul className="mt-3 divide-y divide-stone">
              {apercu.map(o => (
                <li key={o.id} className="py-2.5 flex items-center gap-3">
                  <Monogramme o={o} taille="sm" />
                  <span className="flex-1 min-w-0">
                    <span className="block text-[14px] font-semibold truncate">{o.logiciel} <span className="font-normal text-muted">· {o.offre}</span></span>
                    <span className="flex gap-1.5 mt-1"><Pastille v={o.crit.reservation} /><Pastille v={o.crit.paiement} /><Pastille v={o.crit.trimestre} /></span>
                  </span>
                  <span className="font-serif text-[22px]">{o.prix} €</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] text-muted">Réservations · paiements · inscriptions trimestrielles</p>
          </motion.div>
        </div>
      </section>

      <div className="wrap hidden md:flex items-center gap-3 -mt-4 mb-10 text-[12px] text-muted" aria-hidden="true">
        <span className="relative w-px h-10 bg-stone overflow-hidden"><span className="absolute inset-0 bg-espresso" style={{ animation: 'scrollcue 2.4s cubic-bezier(.22,1,.36,1) infinite' }} /></span>
        Faire défiler
      </div>

      {/* CATALOGUE, ACCESSIBLE TOUT DE SUITE */}
      <section className="wrap mt-16">
        <div className="flex flex-wrap justify-between items-end gap-6 border-b border-stone pb-5">
          <p className="font-serif text-[30px] leading-none">Le catalogue, <em>sans questionnaire.</em></p>
          <a href="#explorer" className="link">Voir les {OFFRES.length} offres <ArrowRight size={14} strokeWidth={1.4} /></a>
        </div>
        <div className="mt-8 grid grid-flow-col auto-cols-[78%] sm:auto-cols-[44%] lg:auto-cols-fr gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-1 px-1">
          {OFFRES.slice(0, 4).map((o, i) => (
            <Reveal key={o.id} delay={i * 0.08} className="snap-start">
              <a href="#explorer" className="group block card p-6 h-full transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-30px_rgba(57,46,40,.35)]">
                <div className="flex justify-between items-start"><Monogramme o={o} /><span className="label !text-[10px]">{CIBLES[o.cible]}</span></div>
                <p className="mt-6 font-serif text-[28px] leading-tight">{o.logiciel}</p>
                <p className="text-[13px] text-muted">Forfait {o.offre}</p>
                <div className="mt-5"><Prix o={o} /></div>
                <p className="mt-5 text-[13px] inline-flex items-center gap-2 font-semibold">Voir la fiche <ArrowRight size={13} className="transition-transform duration-500 group-hover:translate-x-1" /></p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LE PARCOURS */}
      <section className="wrap mt-36">
        <EnTeteSection label="Le parcours" titre={<>De votre idée à votre <em>première réservation.</em></>} />
        <div className="mt-20 grid gap-y-24 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5 lg:pt-24">
            <p className="font-serif text-[140px] leading-[.8] text-sand">01</p>
            <h3 className="display t-3 -mt-10 relative">Trouvez votre <em>logiciel</em></h3>
            <p className="mt-4 text-muted max-w-[40ch]">Comparez les offres sur les mêmes critères. Chaque information non vérifiée reste visible, et chaque recommandation est expliquée.</p>
            <a href="#explorer" className="link mt-6">Explorer</a>
            <div className="mt-10 grid gap-2 max-w-sm">
              {OFFRES.slice(2, 5).map((o, i) => (
                <div key={o.id} className="card px-4 py-3 flex items-center gap-3 transition-transform duration-700" style={{ marginLeft: i * 24 }}>
                  <Monogramme o={o} taille="sm" /><span className="text-[14px] flex-1">{o.logiciel}</span><span className="font-serif text-[20px]">{o.prix ?? '—'} €</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-7" delay={0.1}>
            <div className="aspect-[4/5] img-zoom"><SceneDetail className="w-full h-full" /></div>
            <div className="flex gap-6 items-start mt-6">
              <p className="font-serif text-[88px] leading-[.8] text-sand">02</p>
              <div>
                <h3 className="display t-3">Configurez votre <em>studio</em></h3>
                <p className="mt-3 text-muted">Salles, professeurs, formules, paiement : un guide pas à pas, avec le résultat attendu à chaque étape.</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-4 grid sm:grid-cols-[1fr_1.1fr] gap-8 items-end" delay={0.15}>
            <div className="aspect-[3/4] rounded-t-[999px] overflow-hidden img-zoom"><SceneAccueil className="w-full h-full" /></div>
            <div>
              <p className="font-serif text-[88px] leading-[.8] text-sand">03</p>
              <h3 className="display t-3 mt-2">Accueillez vos <em>premiers élèves</em></h3>
              <p className="mt-3 text-muted">Ouvrez les réservations, faites réserver un élève test et vérifiez que tout fonctionne avant le premier cours.</p>
              <a href="#guides" className="link mt-5">Mes guides</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SIGNATURE : LE STUDIO PREND VIE */}
      <section className="mt-36 bg-almond">
        <div className="wrap py-24 grid lg:grid-cols-[1fr_1.5fr] gap-14 items-center">
          <div>
            <EnTeteSection label="Signature · Le rituel du studio" titre={<>Votre studio <em>prend vie.</em></>}
              texte="À chaque tâche accomplie, votre studio miniature s’habille : les reformers arrivent, les plantes, puis l’accueil, jusqu’à la lumière chaude de votre première réservation." />
            <ol className="mt-10 grid gap-3">
              {STADES_STUDIO.map(s => (
                <li key={s.stade} className={`flex gap-4 items-baseline ${s.stade <= stade ? '' : 'opacity-45'}`}>
                  <span className="font-serif text-[22px] w-6">{s.stade}</span>
                  <span><span className="font-semibold text-[14px]">{s.titre}</span><span className="block text-[13px] text-muted">{s.texte}</span></span>
                </li>
              ))}
            </ol>
            <a href="#studio" className="btn btn-primary mt-10">Ouvrir mon studio</a>
          </div>
          <Reveal className="border border-stone bg-ivory">
            <StudioVivant stade={stade} onChoisir={o => ouvrirEtape(ETAPE_PAR_OBJET[o])} hauteur="h-[380px] md:h-[520px]" />
          </Reveal>
        </div>
      </section>

      {/* QUIZ */}
      <section className="wrap mt-36 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
        <div className="grid grid-cols-3 gap-3 order-2 lg:order-1">
          {['reformer', 'yoga', 'sol'].map((t, i) => (
            <Reveal key={t} delay={i * 0.1} className={i === 1 ? 'translate-y-10' : ''}>
              <div className="aspect-[3/4] overflow-hidden img-zoom rounded-t-[999px]"><IllusPratique type={t} className="w-full h-full" /></div>
            </Reveal>
          ))}
        </div>
        <div className="order-1 lg:order-2">
          <EnTeteSection label="Six questions, deux minutes" titre={<>Quel est l’ADN de <em>votre studio</em> ?</>}
            texte="Votre pratique, votre équipe, votre budget : vous recevez une carte d’identité de votre studio et les logiciels qui vous correspondent, avec leurs raisons." />
          <div className="mt-10 flex flex-wrap gap-6 items-center">
            <a href="#quiz" className="btn btn-primary">{etat.quiz ? 'Revoir mon profil' : 'Commencer le questionnaire'}</a>
            <a href="#explorer" className="link">Ou parcourir librement</a>
          </div>
        </div>
      </section>

      {/* ACCOMPAGNEMENT */}
      <section className="mt-36 bg-sand/70">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[680px] img-zoom">
            <SceneStudio className="absolute inset-0 w-full h-full" />
          </div>
          <div className="px-[clamp(20px,5vw,80px)] py-20 lg:py-28 max-w-[680px]">
            <EnTeteSection label="Accompagnement" titre={<>Chaque étape, <em>en toute simplicité.</em></>}
              texte="Des consignes courtes, le résultat attendu, une aide en cas de blocage. Votre progression est enregistrée : vous reprenez où vous en étiez." />
            <ol className="mt-10 border-t border-espresso/15">
              {ETAPES.map(e => {
                const faite = etapesFaites.includes(e.num);
                return (
                  <li key={e.num} className="border-b border-espresso/15">
                    <button type="button" onClick={() => ouvrirEtape(e.num)} className="w-full py-4 flex items-center gap-5 text-left group">
                      <span className={`w-7 h-7 rounded-full border grid place-content-center text-[12px] transition-colors duration-500 ${faite ? 'bg-sage border-sage text-ivory' : 'border-espresso/30'}`}>{faite ? '✓' : e.num}</span>
                      <span className="flex-1 text-[16px]">{e.titre}</span>
                      <ArrowRight size={15} strokeWidth={1.3} className="opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0" />
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-[13px] text-muted">{etapesFaites.length} étape{etapesFaites.length > 1 ? 's' : ''} sur 6 terminée{etapesFaites.length > 1 ? 's' : ''}</p>
          </div>
        </div>
      </section>
    </>
  );
}
