import { CritKey, Offre, critLabel, euros } from './data';

export type Cible = 'solo' | 'petit' | 'studio';
export type Membres = 'moins30' | '30a100' | 'plus100';

export type Prefs = {
  budget: number | null;
  cible: Cible | null;
  membres: Membres | null;
  besoins: CritKey[];
};

export const PREFS_VIDES: Prefs = { budget: null, cible: null, membres: null, besoins: [] };

export type Statut = 'ok' | 'partiel' | 'verifier' | 'manque';
export type Raison = { statut: Statut; texte: string };
export type Evaluation = {
  raisons: Raison[];
  ok: number; partiel: number; verifier: number; manque: number; total: number;
};

export const LIBELLE_MEMBRES: Record<Membres, string> = {
  moins30: 'Moins de 30 élèves',
  '30a100': '30 à 100 élèves',
  plus100: 'Plus de 100 élèves',
};
export const LIBELLE_CIBLE: Record<Cible, string> = {
  solo: 'Je donne les cours seul·e',
  petit: '2 à 3 professeurs',
  studio: '4 professeurs ou plus',
};

const depuisValeur = (v: string, label: string): Raison => {
  if (v === 'oui') return { statut: 'ok', texte: label };
  if (v === 'option') return { statut: 'partiel', texte: `${label} : sur un forfait supérieur` };
  if (v === 'non') return { statut: 'manque', texte: `${label} : non proposé` };
  return { statut: 'verifier', texte: `${label} : information non vérifiée` };
};

export function evaluer(o: Offre, p: Prefs): Evaluation {
  const raisons: Raison[] = [];

  if (p.budget !== null) {
    if (o.prix === null) raisons.push({ statut: 'verifier', texte: 'Tarif sur devis : budget impossible à vérifier' });
    else if (o.prix > p.budget) raisons.push({ statut: 'manque', texte: `Dépasse votre budget de ${euros(o.prix - p.budget)} par mois` });
    else if (o.prixStatut === 'divergent') raisons.push({ statut: 'verifier', texte: `Dans votre budget selon une source (${euros(o.prix)}), mais les sources divergent` });
    else raisons.push({ statut: 'ok', texte: o.prix === 0 ? 'Gratuit' : `Dans votre budget : ${euros(o.prix)} HT par mois` });
  }

  const equipe = p.cible !== null && p.cible !== 'solo';
  if (equipe) raisons.push(depuisValeur(o.crit.multiProfs, 'Plusieurs professeurs'));
  if (p.membres) {
    const r = depuisValeur(o.crit.membresIllimites, "Nombre d'élèves et de réservations");
    if (o.crit.membresIllimites === 'option') r.texte = 'Réservations plafonnées sur ce forfait : prévoir le forfait supérieur';
    raisons.push(r);
  }
  p.besoins.filter(k => !(equipe && k === 'multiProfs') && !(p.membres && k === 'membresIllimites'))
    .forEach(k => raisons.push(depuisValeur(o.crit[k], critLabel(k))));

  const n = (s: Statut) => raisons.filter(r => r.statut === s).length;
  return { raisons, ok: n('ok'), partiel: n('partiel'), verifier: n('verifier'), manque: n('manque'), total: raisons.length };
}

export const aDesPrefs = (p: Prefs) => p.budget !== null || p.cible !== null || p.membres !== null || p.besoins.length > 0;

/** Classement expliqué : besoins absents, puis forfaits supérieurs, puis besoins couverts, puis informations à vérifier, puis prix. */
export function classer(offres: Offre[], p: Prefs) {
  const evals = offres.map(o => ({ o, e: evaluer(o, p) }));
  const prix = (o: Offre) => o.prix ?? Infinity;
  if (!aDesPrefs(p)) return evals.sort((a, b) => prix(a.o) - prix(b.o) || a.o.logiciel.localeCompare(b.o.logiciel, 'fr'));
  return evals.sort((a, b) =>
    (a.e.manque - b.e.manque) || (a.e.partiel - b.e.partiel) || (b.e.ok - a.e.ok) || (a.e.verifier - b.e.verifier)
    || (prix(a.o) - prix(b.o)) || a.o.logiciel.localeCompare(b.o.logiciel, 'fr'));
}

export const EXPLICATION_CLASSEMENT =
  "D'abord les offres sans besoin absent, puis celles qui couvrent le plus de besoins dans le forfait présenté, puis celles qui laissent le moins d'informations à vérifier, enfin le prix.";
