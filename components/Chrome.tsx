'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, Wind, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Logo } from './illus/Logo';
import { Vue } from '@/lib/store';

const LIENS: { vue: Vue; label: string }[] = [
  { vue: 'explorer', label: 'Explorer' },
  { vue: 'comparer', label: 'Comparer' },
  { vue: 'guides', label: 'Mes guides' },
  { vue: 'studio', label: 'Mon studio' },
];

export function Nav({ vue, aller, onPause }: { vue: Vue; aller: (v: Vue) => void; onPause: () => void }) {
  const [defile, setDefile] = useState(false);
  const [menu, setMenu] = useState(false);
  const [connexion, setConnexion] = useState(false);
  useEffect(() => {
    const f = () => setDefile(window.scrollY > 24);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => setMenu(false), [vue]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${defile || menu ? 'bg-ivory/92 backdrop-blur-sm border-b border-stone' : 'bg-transparent border-b border-transparent'}`}>
        <div className="wrap h-[72px] flex items-center justify-between gap-6">
          <a href="#accueil" onClick={e => { e.preventDefault(); aller('accueil'); }} aria-label="SŌMA, accueil"><Logo /></a>
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-9">
            {LIENS.map(l => (
              <a key={l.vue} href={`#${l.vue}`} className={`link !font-medium ${vue === l.vue ? 'after:!scale-x-100' : 'after:!scale-x-0'}`} aria-current={vue === l.vue ? 'page' : undefined}>{l.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <button type="button" onClick={onPause} className="h-10 px-2 sm:px-3 inline-flex items-center gap-2 text-[13px] text-muted hover:text-espresso transition-colors" aria-label="Une pause : exercice de respiration">
              <Wind size={17} strokeWidth={1.2} /><span className="hidden sm:inline">Une pause</span>
            </button>
            <button type="button" onClick={() => setConnexion(true)} className="hidden md:inline link !font-medium">Se connecter</button>
            <a href="#quiz" className="btn btn-primary !min-h-[40px] !px-4 hidden sm:inline-flex">Commencer</a>
            <button type="button" className="lg:hidden h-10 w-10 grid place-content-center" onClick={() => setMenu(m => !m)} aria-expanded={menu} aria-label="Menu">
              {menu ? <X size={20} strokeWidth={1.2} /> : <Menu size={20} strokeWidth={1.2} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden border-t border-stone">
              <div className="wrap py-6 grid gap-4">
                {LIENS.map(l => <a key={l.vue} href={`#${l.vue}`} className="font-serif text-[30px]">{l.label}</a>)}
                <a href="#quiz" className="btn btn-primary w-fit mt-2">Commencer</a>
                <button type="button" onClick={() => setConnexion(true)} className="link w-fit">Se connecter</button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {connexion && (
          <motion.div className="fixed inset-0 z-50 bg-espresso/30 grid place-items-center p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setConnexion(false)}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="titre-connexion" className="bg-porcelain border border-stone max-w-md w-full p-8"
              initial={{ y: 16 }} animate={{ y: 0 }} onClick={e => e.stopPropagation()}>
              <p className="label">Espace personnel</p>
              <h2 id="titre-connexion" className="display text-[40px] mt-3">Bientôt, <em>votre compte</em>.</h2>
              <p className="mt-4 text-muted">Les comptes arriveront dans une prochaine version. Pour l’instant, votre progression, vos favoris et vos comparaisons sont enregistrés sur cet appareil.</p>
              <button type="button" className="btn btn-primary mt-6" onClick={() => setConnexion(false)} autoFocus>J’ai compris</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer({ aller }: { aller: (v: Vue) => void }) {
  return (
    <footer className="mt-32 border-t border-stone">
      <div className="wrap pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-[30px] leading-tight max-w-[16ch]">De la première décision à la <em>première réservation</em>.</p>
          </div>
          {[
            { t: 'Plateforme', l: [['explorer', 'Explorer les logiciels'], ['comparer', 'Comparer'], ['quiz', 'L’ADN de votre studio']] },
            { t: 'Accompagnement', l: [['guides', 'Mes guides'], ['studio', 'Mon studio']] },
          ].map(col => (
            <div key={col.t}>
              <p className="label mb-4">{col.t}</p>
              <ul className="grid gap-2.5">{col.l.map(([v, label]) => <li key={v}><a href={`#${v}`} onClick={e => { e.preventDefault(); aller(v as Vue); }} className="link !font-normal">{label}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="label mb-4">Le projet</p>
            <p className="text-[14px] text-muted">Projet étudiant 2EP · ECE Paris, 2026–2027.</p>
            <p className="text-[14px] text-muted mt-2">Les données sont relevées sur les sites des éditeurs ; vérifiez-les toujours avant de vous engager.</p>
          </div>
        </div>
        <div className="mt-20 border-t border-stone pt-10 overflow-hidden"><Logo grand /></div>
        <div className="mt-8 flex flex-wrap justify-between gap-4 text-[12px] text-muted">
          <span>© 2026 SŌMA, prototype pédagogique</span>
          <span>Illustrations provisoires, en attendant les photographies</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Mode respiration ---------- */

const CYCLE = { inspire: 4000, expire: 6000 };

function useAmbiance() {
  const ctx = useRef<AudioContext | null>(null);
  const gain = useRef<GainNode | null>(null);
  const demarrer = useCallback(() => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const c = new AC(); ctx.current = c;
      // Bruit brun filtré : un souffle de vent très doux.
      const buf = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
      const d = buf.getChannelData(0); let last = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
      const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
      const filtre = c.createBiquadFilter(); filtre.type = 'lowpass'; filtre.frequency.value = 600;
      const g = c.createGain(); g.gain.value = 0; gain.current = g;
      src.connect(filtre).connect(g).connect(c.destination); src.start();
      g.gain.linearRampToValueAtTime(0.35, c.currentTime + 2);
    } catch { /* audio indisponible */ }
  }, []);
  const arreter = useCallback(() => {
    const c = ctx.current; if (!c) return;
    try { gain.current?.gain.linearRampToValueAtTime(0, c.currentTime + 0.8); setTimeout(() => c.close(), 900); } catch { /* ignoré */ }
    ctx.current = null;
  }, []);
  return { demarrer, arreter };
}

export function Pause({ ouvert, fermer }: { ouvert: boolean; fermer: () => void }) {
  const [phase, setPhase] = useState<'inspire' | 'expire'>('inspire');
  const [reste, setReste] = useState(60);
  const [son, setSon] = useState(false);
  const { demarrer, arreter } = useAmbiance();
  const sortir = useCallback(() => { arreter(); setSon(false); fermer(); }, [arreter, fermer]);

  useEffect(() => {
    if (!ouvert) return;
    setPhase('inspire'); setReste(60);
    let p: 'inspire' | 'expire' = 'inspire';
    let t: ReturnType<typeof setTimeout>;
    const boucle = () => { t = setTimeout(() => { p = p === 'inspire' ? 'expire' : 'inspire'; setPhase(p); boucle(); }, CYCLE[p]); };
    boucle();
    const compte = setInterval(() => setReste(r => r - 1), 1000);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') sortir(); };
    window.addEventListener('keydown', esc);
    return () => { clearTimeout(t); clearInterval(compte); window.removeEventListener('keydown', esc); };
  }, [ouvert, sortir]);
  useEffect(() => { if (ouvert && reste <= 0) sortir(); }, [reste, ouvert, sortir]);

  const basculerSon = () => { if (son) { arreter(); setSon(false); } else { demarrer(); setSon(true); } };
  const grand = phase === 'inspire';

  return (
    <AnimatePresence>
      {ouvert && (
        <motion.div className="fixed inset-0 z-[70] bg-almond grid place-items-center" role="dialog" aria-modal="true" aria-label="Une pause : exercice de respiration"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
          <div className="absolute top-6 inset-x-0 wrap flex justify-between items-center">
            <span className="label">Une pause · {Math.max(reste, 0)} s</span>
            <div className="flex gap-2">
              <button type="button" onClick={basculerSon} className="h-10 px-3 inline-flex items-center gap-2 text-[13px] border border-stone bg-porcelain" aria-pressed={son}>
                {son ? <Volume2 size={16} strokeWidth={1.2} /> : <VolumeX size={16} strokeWidth={1.2} />} Ambiance {son ? 'activée' : 'coupée'}
              </button>
              <button type="button" onClick={sortir} className="h-10 px-3 inline-flex items-center gap-2 text-[13px] border border-stone bg-porcelain" autoFocus>
                <X size={16} strokeWidth={1.2} /> Revenir
              </button>
            </div>
          </div>
          <div className="grid place-items-center gap-10">
            <motion.svg viewBox="-100 -100 200 200" className="w-[min(62vw,380px)] h-auto" aria-hidden="true"
              animate={{ scale: grand ? 1.18 : 0.78, rotate: grand ? 12 : 0 }} transition={{ duration: (grand ? CYCLE.inspire : CYCLE.expire) / 1000, ease: 'easeInOut' }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <ellipse key={i} cx="0" cy="-40" rx="22" ry="44" transform={`rotate(${i * 45})`} fill={i % 2 ? '#D8B8AD' : '#A8B09A'} opacity=".45" />
              ))}
              {Array.from({ length: 8 }).map((_, i) => (
                <ellipse key={`b${i}`} cx="0" cy="-24" rx="12" ry="26" transform={`rotate(${i * 45 + 22.5})`} fill="#F8F5EF" opacity=".7" />
              ))}
              <circle r="10" fill="#B87960" opacity=".8" />
            </motion.svg>
            <AnimatePresence mode="wait">
              <motion.p key={phase} className="display text-[clamp(44px,7vw,84px)] italic" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.8 }} aria-live="polite">
                {grand ? 'Inspirez' : 'Expirez'}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="absolute bottom-8 text-[13px] text-muted">Retour automatique au bout d’une minute · Échap pour revenir</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Célébration : lumière et pétales ---------- */

export function Celebration({ ouvert, fermer, aller }: { ouvert: boolean; fermer: () => void; aller: (v: Vue) => void }) {
  const petales = Array.from({ length: 18 }).map((_, i) => ({
    left: (i * 53) % 100, delai: (i * 0.37) % 4, duree: 7 + (i % 5), dx: `${((i % 7) - 3) * 30}px`, rot: `${200 + i * 40}deg`, c: i % 3 ? '#D8B8AD' : '#EFE7DB',
  }));
  return (
    <AnimatePresence>
      {ouvert && (
        <motion.div className="fixed inset-0 z-[65] overflow-hidden bg-ivory grid place-items-center text-center" role="dialog" aria-modal="true" aria-labelledby="titre-celebration"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}>
          <motion.div className="absolute -top-1/3 -left-1/4 w-[120vw] h-[120vh] origin-top-left pointer-events-none"
            style={{ background: 'linear-gradient(115deg, rgba(255,244,222,.9) 0%, rgba(255,244,222,0) 55%)' }}
            initial={{ opacity: 0, rotate: -4 }} animate={{ opacity: 1, rotate: 0 }} transition={{ duration: 3, ease: 'easeOut' }} />
          {petales.map((p, i) => (
            <span key={i} className="absolute top-0 w-3 h-4 rounded-[60%_0_60%_0] pointer-events-none"
              style={{ left: `${p.left}%`, background: p.c, animation: `petal ${p.duree}s linear ${p.delai}s infinite`, ['--dx' as string]: p.dx, ['--rot' as string]: p.rot }} />
          ))}
          <div className="relative px-6">
            <motion.p className="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>Étape 6 terminée</motion.p>
            <h2 id="titre-celebration" className="display t-1 mt-6">
              <motion.span className="block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1.2 }}>Votre première réservation.</motion.span>
              <motion.em className="block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 1.2 }}>Le début d’une belle histoire.</motion.em>
            </h2>
            <motion.div className="mt-12 flex flex-wrap gap-4 justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }}>
              <button type="button" className="btn btn-primary" autoFocus onClick={() => { fermer(); aller('studio'); }}>Voir mon studio</button>
              <button type="button" className="btn btn-ghost" onClick={fermer}>Fermer</button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
