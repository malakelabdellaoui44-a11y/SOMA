'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, ReactNode } from 'react';
import { Prefs, PREFS_VIDES } from './engine';

export type Profil = 'intimiste' | 'signature' | 'mouvement' | 'collectif';
export type QuizReponses = {
  pratique: string | null;
  cible: Prefs['cible'];
  membres: Prefs['membres'];
  budget: number | null;
  reservations: 'tout-en-ligne' | 'reserve-en-ligne' | 'moi-meme' | null;
  essentiels: string[];
};
export type QuizResultat = { reponses: QuizReponses; profil: Profil; date: string };

export type EtatEtape = { checks: boolean[]; faite: boolean };

export type Etat = {
  prenom: string;
  prefs: Prefs;
  favoris: string[];
  comparaison: string[];
  choisi: string | null;
  quiz: QuizResultat | null;
  guide: { etapes: Record<number, EtatEtape>; courante: number };
  celebre: boolean;
  vue: 'grille' | 'liste';
};

export const MAX_COMPARAISON = 4;
const CLE = 'soma-etat-v1';

const INITIAL: Etat = {
  prenom: 'Malak',
  prefs: PREFS_VIDES,
  favoris: [],
  comparaison: [],
  choisi: null,
  quiz: null,
  guide: { etapes: {}, courante: 1 },
  celebre: false,
  vue: 'grille',
};

type Ctx = {
  etat: Etat;
  maj: (f: (e: Etat) => Etat) => void;
  setPrefs: (p: Prefs) => void;
  basculerFavori: (id: string) => void;
  basculerComparaison: (id: string) => void;
  choisir: (id: string | null) => void;
  etapesFaites: number[];
  pret: boolean;
};

const C = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [etat, setEtat] = useState<Etat>(INITIAL);
  const [pret, setPret] = useState(false);
  const charge = useRef(false);

  useEffect(() => {
    try {
      const brut = localStorage.getItem(CLE);
      if (brut) setEtat({ ...INITIAL, ...JSON.parse(brut) });
    } catch { /* stockage indisponible : on continue sans */ }
    charge.current = true;
    setPret(true);
  }, []);

  useEffect(() => {
    if (!charge.current) return;
    try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* ignoré */ }
  }, [etat]);

  const maj = useCallback((f: (e: Etat) => Etat) => setEtat(e => f(e)), []);

  const valeur = useMemo<Ctx>(() => {
    const etapesFaites = Object.entries(etat.guide.etapes).filter(([, v]) => v.faite).map(([k]) => Number(k));
    return {
      etat, maj, pret, etapesFaites,
      setPrefs: prefs => maj(e => ({ ...e, prefs })),
      basculerFavori: id => maj(e => ({ ...e, favoris: e.favoris.includes(id) ? e.favoris.filter(x => x !== id) : [...e.favoris, id] })),
      basculerComparaison: id => maj(e => {
        if (e.comparaison.includes(id)) return { ...e, comparaison: e.comparaison.filter(x => x !== id) };
        if (e.comparaison.length >= MAX_COMPARAISON) return e;
        return { ...e, comparaison: [...e.comparaison, id] };
      }),
      choisir: id => maj(e => {
        const etapes = { ...e.guide.etapes };
        if (id) etapes[1] = { checks: [true, true, true], faite: true };
        return { ...e, choisi: id, guide: { ...e.guide, etapes } };
      }),
    };
  }, [etat, maj, pret]);

  return <C.Provider value={valeur}>{children}</C.Provider>;
}

export function useStore() {
  const v = useContext(C);
  if (!v) throw new Error('useStore hors StoreProvider');
  return v;
}

/* Navigation par ancre (#explorer, #studio…) : fonctionne en export statique, partout. */
export const VUES = ['accueil', 'explorer', 'comparer', 'quiz', 'studio', 'guides'] as const;
export type Vue = (typeof VUES)[number];

export function useVue(): [Vue, (v: Vue) => void] {
  const lire = (): Vue => {
    if (typeof window === 'undefined') return 'accueil';
    const h = window.location.hash.replace('#', '') as Vue;
    return (VUES as readonly string[]).includes(h) ? h : 'accueil';
  };
  const [vue, setVue] = useState<Vue>('accueil');
  useEffect(() => {
    setVue(lire());
    const f = () => { setVue(lire()); window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); };
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);
  const aller = useCallback((v: Vue) => {
    if (window.location.hash === '#' + v) window.scrollTo({ top: 0, behavior: 'smooth' });
    else window.location.hash = v;
  }, []);
  return [vue, aller];
}
