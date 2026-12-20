'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Play } from 'lucide-react';
import { useState } from 'react';
import { ETAPES } from '@/lib/guides';
import { offreById } from '@/lib/data';
import { useStore, Vue } from '@/lib/store';
import { EcranAnnote, SceneDetail } from '../illus/Scenes';
import { TitreRevele } from '../ui';

function Accordeon({ q, r }: { q: string; r: string }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="border-b border-stone">
      <button type="button" onClick={() => setOuvert(o => !o)} aria-expanded={ouvert} className="w-full py-4 flex justify-between items-center gap-4 text-left text-[15px]">
        {q}<ChevronDown size={16} strokeWidth={1.3} className={`flex-none transition-transform duration-500 ${ouvert ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {ouvert && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <p className="pb-5 text-[14px] text-muted max-w-[60ch]">{r}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Guides({ aller, celebrer }: { aller: (v: Vue) => void; celebrer: () => void }) {
  const { etat, maj, etapesFaites } = useStore();
  const n = etat.guide.courante;
  const etape = ETAPES[n - 1];
  const st = etat.guide.etapes[n] ?? { checks: etape.checklist.map(() => false), faite: false };
  const choisi = etat.choisi ? offreById(etat.choisi) : null;

  const aller_a = (k: number) => maj(e => ({ ...e, guide: { ...e.guide, courante: Math.min(Math.max(k, 1), 6) } }));
  const cocher = (j: number) => maj(e => {
    const prev = e.guide.etapes[n] ?? { checks: etape.checklist.map(() => false), faite: false };
    const checks = etape.checklist.map((_, i) => (i === j ? !prev.checks[i] : !!prev.checks[i]));
    return { ...e, guide: { ...e.guide, etapes: { ...e.guide.etapes, [n]: { ...prev, checks } } } };
  });
  const terminer = () => {
    const deja = st.faite;
    maj(e => ({ ...e, guide: { ...e.guide, etapes: { ...e.guide.etapes, [n]: { checks: etape.checklist.map(() => true), faite: !deja } } }, celebre: e.celebre || (n === 6 && !deja) }));
    if (!deja) {
      if (n === 6) celebrer();
      else aller_a(n + 1);
    }
  };
  const toutCoche = etape.checklist.every((_, i) => st.checks[i]);

  return (
    <div className="wrap pt-[128px]">
      <header className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-end">
        <div>
          <p className="label">Mes guides · {etapesFaites.length} sur 6</p>
          <TitreRevele className="display t-1 mt-5" lignes={['Un mouvement', <em key="e">à la fois.</em>]} />
        </div>
        <p className="text-[17px] text-muted max-w-[46ch]">Six étapes, du choix du logiciel à la première réservation vérifiée. Votre progression est enregistrée automatiquement : vous pouvez reprendre plus tard.</p>
      </header>

      <div className="mt-16 grid lg:grid-cols-[300px_1fr] gap-12 lg:gap-20">
        {/* Frise verticale */}
        <nav aria-label="Étapes du parcours" className="lg:sticky lg:top-[100px] self-start">
          <ol className="relative">
            <span className="absolute left-[15px] top-4 bottom-4 w-px bg-stone" aria-hidden="true" />
            <motion.span className="absolute left-[15px] top-4 w-px bg-sage origin-top" aria-hidden="true"
              animate={{ height: `calc(${(etapesFaites.length / 6) * 100}% - 32px)` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
            {ETAPES.map(e => {
              const faite = etapesFaites.includes(e.num);
              const active = e.num === n;
              return (
                <li key={e.num} className="relative">
                  <button type="button" onClick={() => aller_a(e.num)} aria-current={active ? 'step' : undefined}
                    className="w-full flex items-center gap-4 py-3 text-left group">
                    <span className={`relative z-10 w-8 h-8 rounded-full grid place-content-center text-[12px] border transition-all duration-500 ${faite ? 'bg-sage border-sage text-ivory' : active ? 'bg-espresso border-espresso text-ivory' : 'bg-ivory border-taupe/60'}`}>
                      {faite ? <Check size={14} strokeWidth={1.8} /> : String(e.num).padStart(2, '0')}
                    </span>
                    <span className={`text-[15px] transition-colors ${active ? 'font-semibold' : 'text-muted group-hover:text-espresso'}`}>{e.titre}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Étape active */}
        <AnimatePresence mode="wait">
          <motion.article key={n} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-muted border-b border-stone pb-4">
              <span>Logiciel : <span className="text-espresso">{choisi ? `${choisi.logiciel} ${choisi.offre}` : 'pas encore choisi'}</span></span>
              <span>Version : à renseigner</span>
              <span>Dernière vérification : à venir</span>
              <span className="text-terracotta">Guide de démonstration, à valider sur le logiciel pilote</span>
            </div>
            <p className="font-serif text-[120px] leading-[.8] text-sand mt-10">{String(n).padStart(2, '0')}</p>
            <h2 className="display t-2 -mt-8 relative">{etape.titre}</h2>
            <p className="mt-4 text-[17px] text-muted max-w-[58ch]">{etape.intention}</p>

            {n === 1 && (
              <div className="mt-8 p-5 border border-stone bg-porcelain flex flex-wrap items-center justify-between gap-4">
                <p className="text-[15px]">{choisi ? <>Votre logiciel : <span className="font-semibold">{choisi.logiciel} · {choisi.offre}</span></> : 'Vous n’avez pas encore choisi de logiciel.'}</p>
                <button type="button" onClick={() => aller('explorer')} className="btn btn-primary">{choisi ? 'Revoir les offres' : 'Explorer les logiciels'}</button>
              </div>
            )}

            {/* Zone vidéo (illustrée) */}
            <figure className="mt-10 relative aspect-video overflow-hidden border border-stone group">
              <SceneDetail className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 bg-espresso/10" />
              <div className="absolute inset-0 grid place-content-center justify-items-center text-center gap-4">
                <span className="w-16 h-16 rounded-full bg-ivory/95 grid place-content-center transition-transform duration-700 group-hover:scale-105"><Play size={20} strokeWidth={1.2} className="ml-1" /></span>
                <span className="px-3 py-1.5 bg-ivory/95 text-[12px]">Démonstration vidéo · à enregistrer en phase 2</span>
              </div>
            </figure>

            <div className="mt-14 grid xl:grid-cols-[1.1fr_1fr] gap-12">
              <div>
                <h3 className="label mb-5">Les gestes</h3>
                <ol className="grid gap-5">
                  {etape.instructions.map((t, i) => (
                    <li key={i} className="grid grid-cols-[36px_1fr] gap-3">
                      <span className="font-serif text-[26px] leading-none text-taupe">{i + 1}</span>
                      <span className="text-[15px] leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-10 p-6 bg-sage-soft/60 border-l-2 border-olive">
                  <p className="label !text-olive">Résultat attendu</p>
                  <p className="mt-2 text-[15px]">{etape.resultat}</p>
                </div>
              </div>
              <EcranAnnote titre={etape.ecran.titre} zones={etape.ecran.zones} />
            </div>

            <div className="mt-14 grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="label mb-5">Ma liste de vérification</h3>
                <ul className="grid gap-3">
                  {etape.checklist.map((c, j) => (
                    <li key={c}>
                      <label className="flex items-center gap-3 cursor-pointer text-[15px]">
                        <input type="checkbox" className="check" checked={!!st.checks[j]} onChange={() => cocher(j)} />
                        <span className={`transition-colors duration-500 ${st.checks[j] ? 'text-muted line-through decoration-taupe' : ''}`}>{c}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="label mb-2">Besoin d’aide ?</h3>
                {etape.depannage.map(d => <Accordeon key={d.q} {...d} />)}
              </div>
            </div>

            <div className="mt-14 pt-8 border-t border-stone flex flex-wrap items-center justify-between gap-4">
              <button type="button" onClick={() => aller_a(n - 1)} disabled={n === 1} className="link disabled:opacity-30"><ArrowLeft size={14} strokeWidth={1.4} /> Étape précédente</button>
              <div className="flex flex-wrap items-center gap-4">
                {n < 6 && <button type="button" onClick={() => aller_a(n + 1)} className="link">Passer <ArrowRight size={14} strokeWidth={1.4} /></button>}
                <motion.button type="button" whileTap={{ scale: 0.97 }} onClick={terminer} className={`btn ${st.faite ? 'btn-ghost' : 'btn-primary'}`}>
                  {st.faite ? 'Étape terminée ✓ · rouvrir' : n === 6 ? 'J’ai vérifié ma réservation' : toutCoche ? 'Terminer et continuer' : 'Marquer comme terminée'}
                </motion.button>
              </div>
            </div>
            <p className="mt-4 text-[12px] text-muted">Progression enregistrée automatiquement sur cet appareil.</p>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
