'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useState } from 'react';
import { Nav, Footer, Pause, Celebration } from '@/components/Chrome';
import Accueil from '@/components/views/Accueil';
import Explorer, { FicheOffre, Plateau } from '@/components/views/Explorer';
import Comparer from '@/components/views/Comparer';
import Quiz from '@/components/views/Quiz';
import Studio from '@/components/views/Studio';
import Guides from '@/components/views/Guides';
import { Offre, offreById } from '@/lib/data';
import { StoreProvider, useStore, useVue } from '@/lib/store';

function App() {
  const [vue, aller] = useVue();
  const { maj, pret } = useStore();
  const [fiche, setFiche] = useState<Offre | null>(null);
  const [pause, setPause] = useState(false);
  const [fete, setFete] = useState(false);
  const fermerFiche = useCallback(() => setFiche(null), []);
  const fermerPause = useCallback(() => setPause(false), []);
  const ouvrirEtape = useCallback((n: number) => {
    maj(e => ({ ...e, guide: { ...e.guide, courante: n } }));
    aller('guides');
  }, [maj, aller]);
  const ouvrirFiche = (o: Offre) => setFiche(o);

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-porcelain focus:px-4 focus:py-2">Aller au contenu</a>
      <Nav vue={vue} aller={aller} onPause={() => setPause(true)} />
      <main id="contenu" aria-hidden={pause || undefined}>
        <AnimatePresence mode="wait">
          <motion.div key={vue} initial={{ opacity: 0 }} animate={{ opacity: pret ? 1 : 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            {vue === 'accueil' && <Accueil aller={aller} ouvrirEtape={ouvrirEtape} />}
            {vue === 'explorer' && <Explorer onFiche={ouvrirFiche} />}
            {vue === 'comparer' && <Comparer onFiche={ouvrirFiche} />}
            {vue === 'quiz' && <Quiz aller={aller} />}
            {vue === 'studio' && <Studio aller={aller} ouvrirEtape={ouvrirEtape} onFiche={id => setFiche(offreById(id) ?? null)} />}
            {vue === 'guides' && <Guides aller={aller} celebrer={() => setFete(true)} />}
          </motion.div>
        </AnimatePresence>
      </main>
      {vue !== 'quiz' && <Footer aller={aller} />}
      {(vue === 'explorer' || vue === 'accueil') && <Plateau />}
      <FicheOffre o={fiche} fermer={fermerFiche} />
      <Pause ouvert={pause} fermer={fermerPause} />
      <Celebration ouvert={fete} fermer={() => setFete(false)} aller={aller} />
    </>
  );
}

export default function Page() {
  return <StoreProvider><App /></StoreProvider>;
}
