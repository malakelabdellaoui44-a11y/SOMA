// Catalogue SŌMA — données relevées le 19/12/2026 sur les sites des éditeurs et des annuaires.
// Règle du projet : un tarif sur devis reste inconnu, un critère non vérifié reste « inconnu ».
// Valeurs : oui | non | option (forfait supérieur) | inconnu (non vérifié)

export type V = 'oui' | 'non' | 'option' | 'inconnu';

export type CritKey =
  | 'reservation' | 'paiement' | 'hebdo' | 'trimestre' | 'reconduit' | 'attente'
  | 'visio' | 'replay' | 'app' | 'widget' | 'factures' | 'export' | 'multiProfs' | 'membresIllimites';

export const CRITERES: { key: CritKey; label: string; court: string }[] = [
  { key: 'reservation', label: "Réservation en ligne par l'élève", court: 'Réservations' },
  { key: 'paiement', label: 'Paiement en ligne intégré', court: 'Paiements' },
  { key: 'hebdo', label: 'Cours répété chaque semaine', court: 'Cours récurrents' },
  { key: 'trimestre', label: 'Inscription reconduite pour un trimestre', court: 'Inscriptions trimestrielles' },
  { key: 'reconduit', label: 'Abonnement reconduit automatiquement', court: 'Abonnements' },
  { key: 'attente', label: "Liste d'attente", court: "Liste d'attente" },
  { key: 'visio', label: 'Cours en visio', court: 'Visio' },
  { key: 'replay', label: 'Vidéos en replay', court: 'Replay' },
  { key: 'app', label: 'Application ou espace élève', court: 'Application' },
  { key: 'widget', label: 'Planning intégrable au site internet', court: 'Site internet' },
  { key: 'factures', label: 'Factures', court: 'Factures' },
  { key: 'export', label: 'Export des données', court: 'Export' },
  { key: 'multiProfs', label: 'Plusieurs professeurs', court: 'Gestion des professeurs' },
  { key: 'membresIllimites', label: "Élèves ou réservations sans plafond", court: 'Membres' },
];

export const critLabel = (k: CritKey) => CRITERES.find(c => c.key === k)!.label;

export type Offre = {
  id: string;
  logiciel: string;
  offre: string;
  monogramme: string;
  editeur: string;
  pays: string;
  description: string;
  cible: 'solo' | 'petit' | 'studio';
  prix: number | null;
  prixStatut: 'public' | 'devis' | 'divergent';
  prixNote?: string;
  facturation: string;
  miseEnService: string;
  fraisPaiement: string;
  essai: string;
  versionGratuite: boolean;
  profs: string;
  crit: Record<CritKey, V>;
  avantages: string[];
  limites: string[];
  support: string;
  miseEnPlace: string;
  sources: { label: string; url: string }[];
  verif: string; // AAAA-MM-JJ
  remarque?: string;
};

const NON_EVALUE_SUPPORT = 'Non évalué : sera mesuré pendant les tests utilisateurs';
const NON_EVALUEE_MISE_EN_PLACE = 'Non évaluée : sera chronométrée pendant les essais';

export const CIBLES: Record<Offre['cible'], string> = {
  solo: 'Prof indépendant·e',
  petit: 'Petit studio',
  studio: 'Studio',
};

export const OFFRES: Offre[] = [
  {
    id: 'izisolo-essentiel', logiciel: 'IziSolo', offre: 'Essentiel', monogramme: 'Iz',
    editeur: 'IziSolo', pays: 'France',
    description: "Outil de gestion gratuit pour profs indépendantes : agenda, élèves, encaissements et factures. Les élèves ne réservent pas en ligne.",
    cible: 'solo', prix: 0, prixStatut: 'public',
    facturation: 'Gratuit, sans limite de durée', miseEnService: 'Gratuite', fraisPaiement: 'Aucun paiement en ligne',
    essai: '30 jours du plan Complet offerts', versionGratuite: true, profs: 'Un·e prof',
    crit: { reservation: 'non', paiement: 'non', hebdo: 'oui', trimestre: 'inconnu', reconduit: 'inconnu', attente: 'non', visio: 'non', replay: 'inconnu', app: 'non', widget: 'oui', factures: 'oui', export: 'oui', multiProfs: 'non', membresIllimites: 'oui' },
    avantages: ['Gratuit pour toujours, sans carte bancaire', 'Factures numérotées et déclaration URSSAF', 'Planning intégrable à son site'],
    limites: ["Pas de réservation ni de paiement en ligne par l'élève", 'Prévu pour un·e prof seul·e'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [{ label: 'izisolo.fr', url: 'https://www.izisolo.fr/' }], verif: '2026-12-19',
  },
  {
    id: 'izisolo-studio', logiciel: 'IziSolo', offre: 'Studio', monogramme: 'Iz',
    editeur: 'IziSolo', pays: 'France',
    description: "Version multi-profs d'IziSolo : réservation et paiement en ligne, espace élève, liste d'attente et cours en visio.",
    cible: 'studio', prix: 59, prixStatut: 'public',
    facturation: 'Mensuel, deux mois offerts par an', miseEnService: 'Gratuite',
    fraisPaiement: 'Stripe 1,5 % + 0,25 € par transaction ; 1 % prélevé par IziSolo sur sa facture (indiqué pour Complet, à confirmer pour Studio)',
    essai: '30 jours, sans carte', versionGratuite: true, profs: 'Illimités',
    crit: { reservation: 'oui', paiement: 'oui', hebdo: 'oui', trimestre: 'inconnu', reconduit: 'inconnu', attente: 'oui', visio: 'oui', replay: 'inconnu', app: 'oui', widget: 'oui', factures: 'oui', export: 'oui', multiProfs: 'oui', membresIllimites: 'oui' },
    avantages: ['Profs illimités', 'Paiement sur votre propre compte Stripe', 'Essai de 30 jours sans carte'],
    limites: ["L'espace élève est une page web, pas une application installée", 'Inscriptions au trimestre non précisées'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [{ label: 'izisolo.fr', url: 'https://www.izisolo.fr/' }], verif: '2026-12-19',
  },
  {
    id: 'momoyoga-standard', logiciel: 'Momoyoga', offre: 'Standard', monogramme: 'Mo',
    editeur: 'Momoyoga', pays: 'Pays-Bas',
    description: "Logiciel pensé pour le yoga : réservations, paiements, cours en ligne, vidéos à la demande et application élève.",
    cible: 'petit', prix: 34, prixStatut: 'public', prixNote: "Facturé à l'année, TVA en sus",
    facturation: "Annuel (le mensuel revient plus de 20 % plus cher), TVA en sus", miseEnService: 'Non précisée', fraisPaiement: 'Frais Stripe uniquement',
    essai: '14 jours', versionGratuite: true, profs: 'Non précisé',
    crit: { reservation: 'oui', paiement: 'oui', hebdo: 'inconnu', trimestre: 'inconnu', reconduit: 'non', attente: 'oui', visio: 'oui', replay: 'oui', app: 'oui', widget: 'inconnu', factures: 'inconnu', export: 'oui', multiProfs: 'inconnu', membresIllimites: 'oui' },
    avantages: ['Élèves et cours illimités', 'Vidéos à la demande incluses', 'Application élève gratuite'],
    limites: ['Adhésions reconduites automatiquement réservées au forfait Plus', 'Prix annoncés hors TVA'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [{ label: 'momoyoga.com/pricing', url: 'https://www.momoyoga.com/en/pricing' }], verif: '2026-12-19',
  },
  {
    id: 'momoyoga-plus', logiciel: 'Momoyoga', offre: 'Plus', monogramme: 'Mo',
    editeur: 'Momoyoga', pays: 'Pays-Bas',
    description: "Le forfait Standard, avec en plus les adhésions récurrentes, les codes promo, les e-mails personnalisés et plusieurs comptes avec accès complet.",
    cible: 'studio', prix: 69, prixStatut: 'public', prixNote: "Facturé à l'année, TVA en sus",
    facturation: "Annuel (le mensuel revient plus de 20 % plus cher), TVA en sus", miseEnService: 'Non précisée', fraisPaiement: 'Frais Stripe uniquement',
    essai: '14 jours', versionGratuite: true, profs: 'Plusieurs comptes',
    crit: { reservation: 'oui', paiement: 'oui', hebdo: 'inconnu', trimestre: 'inconnu', reconduit: 'oui', attente: 'oui', visio: 'oui', replay: 'oui', app: 'oui', widget: 'inconnu', factures: 'inconnu', export: 'oui', multiProfs: 'oui', membresIllimites: 'oui' },
    avantages: ['Adhésions reconduites automatiquement', 'Plusieurs comptes avec accès complet', 'Marque et e-mails personnalisés'],
    limites: ['Prix annoncés hors TVA', 'Inscriptions au trimestre non précisées'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [{ label: 'momoyoga.com/pricing', url: 'https://www.momoyoga.com/en/pricing' }], verif: '2026-12-19',
  },
  {
    id: 'eversports-light', logiciel: 'Eversports Manager', offre: 'Light', monogramme: 'Ev',
    editeur: 'Eversports', pays: 'Autriche',
    description: "Logiciel de gestion de studio : planning, clients, comptabilité, cours en direct et vidéos à la demande. Toutes les fonctions sont incluses dans chaque forfait.",
    cible: 'petit', prix: 49, prixStatut: 'public', prixNote: "Facturé à l'année, HT, + 99 € de mise en service",
    facturation: 'Annuel, HT', miseEnService: '99 € une fois', fraisPaiement: 'Frais du prestataire de paiement, variables (grille non publiée)',
    essai: 'Pas d’essai, démo sur rendez-vous', versionGratuite: false, profs: 'Non précisé',
    crit: { reservation: 'oui', paiement: 'oui', hebdo: 'inconnu', trimestre: 'inconnu', reconduit: 'inconnu', attente: 'inconnu', visio: 'oui', replay: 'oui', app: 'oui', widget: 'inconnu', factures: 'oui', export: 'inconnu', multiProfs: 'inconnu', membresIllimites: 'option' },
    avantages: ['Toutes les fonctions dans chaque forfait', 'Application Eversports gratuite pour les élèves', 'Nombreux moyens de paiement via Stripe'],
    limites: ['Plafond de 49 réservations par mois (Starter : 84 €, jusqu’à 199)', 'Un avis utilisateur signale l’impossibilité de fixer un abonnement sur une saison : à vérifier'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [
      { label: 'eversportsmanager.com/pricing', url: 'https://www.eversportsmanager.com/pricing' },
      { label: 'Capterra France', url: 'https://www.capterra.fr/software/161944/eversports-manager' },
    ], verif: '2026-12-19',
  },
  {
    id: 'bsport-start', logiciel: 'bsport', offre: 'Start', monogramme: 'bs',
    editeur: 'bsport', pays: 'France',
    description: "Plateforme française pour studios boutique : réservations illimitées et paiement en ligne. Visio, replay et application à votre marque arrivent avec les forfaits supérieurs.",
    cible: 'studio', prix: null, prixStatut: 'devis', prixNote: 'Sur devis. Les annuaires évoquent 120 à 150 €, sans confirmation de l’éditeur',
    facturation: 'Contrat (durée non publiée)', miseEnService: 'Non publiée', fraisPaiement: 'Non publiés',
    essai: 'Pas d’essai standard ; période offerte possible dans le contrat', versionGratuite: false, profs: 'Non précisé',
    crit: { reservation: 'oui', paiement: 'oui', hebdo: 'inconnu', trimestre: 'inconnu', reconduit: 'inconnu', attente: 'inconnu', visio: 'option', replay: 'option', app: 'option', widget: 'oui', factures: 'inconnu', export: 'inconnu', multiProfs: 'inconnu', membresIllimites: 'oui' },
    avantages: ['Réservations illimitées', 'Éditeur français', 'Montée en gamme progressive (Build, Engage, Elevate)'],
    limites: ['Tarif non public', 'Application à votre marque seulement à partir du forfait Engage'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [
      { label: 'pro.bsport.io/pricing', url: 'https://pro.bsport.io/pricing' },
      { label: 'Capterra France', url: 'https://www.capterra.fr/software/197172/bsport' },
    ], verif: '2026-12-19',
  },
  {
    id: 'deciplus-micro', logiciel: 'Xplor Deciplus', offre: 'Micro studio', monogramme: 'De',
    editeur: 'Xplor', pays: 'France',
    description: "Logiciel tout-en-un pour salles et studios : planning, réservation en ligne, paiements automatisés, abonnements et application membre.",
    cible: 'studio', prix: 69, prixStatut: 'divergent', prixNote: 'Sources divergentes : 69 €/mois par utilisateur (Appvizer) ou 79 €/mois (La Fabrique du Net)',
    facturation: 'Non vérifiée', miseEnService: 'Non vérifiée', fraisPaiement: 'Non vérifiés',
    essai: 'Non vérifié', versionGratuite: false, profs: 'Non précisé',
    crit: { reservation: 'oui', paiement: 'oui', hebdo: 'inconnu', trimestre: 'inconnu', reconduit: 'oui', attente: 'inconnu', visio: 'inconnu', replay: 'inconnu', app: 'oui', widget: 'inconnu', factures: 'oui', export: 'inconnu', multiProfs: 'inconnu', membresIllimites: 'inconnu' },
    avantages: ['Paiements et facturation automatisés', 'Application membre disponible', 'Éditeur présent en France'],
    limites: ['Tarif à confirmer sur la page officielle', 'Pensé d’abord pour les salles de sport'],
    support: NON_EVALUE_SUPPORT, miseEnPlace: NON_EVALUEE_MISE_EN_PLACE,
    sources: [
      { label: 'Appvizer', url: 'https://www.appvizer.fr/loisirs/clubs/deciplus' },
      { label: 'La Fabrique du Net', url: 'https://www.lafabriquedunet.fr/logiciel/deciplus' },
    ], verif: '2026-12-19',
  },
];

export const offreById = (id: string) => OFFRES.find(o => o.id === id);

export const euros = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' €';

export const dateFr = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
};
