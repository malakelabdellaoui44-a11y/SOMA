// Parcours guidé — contenu de démonstration, à valider sur les deux logiciels pilotes (phase 2).
// Chaque guide final indiquera la version du logiciel et la date de vérification.

export type Etape = {
  num: number;
  titre: string;
  intention: string;
  instructions: string[];
  resultat: string;
  checklist: string[];
  depannage: { q: string; r: string }[];
  ecran: { titre: string; zones: string[] }; // capture annotée (illustrée)
};

export const ETAPES: Etape[] = [
  {
    num: 1, titre: 'Choisir mon logiciel',
    intention: 'Retenir un outil qui couvre vos besoins dès aujourd’hui, sans payer pour ce dont vous n’avez pas besoin.',
    instructions: [
      'Ouvrez l’explorateur et indiquez votre budget, la taille de votre équipe et vos fonctions indispensables.',
      'Comparez deux à quatre offres côte à côte et lisez les informations marquées « à vérifier ».',
      'Posez vos questions à l’éditeur pour chaque point non vérifié, en particulier les inscriptions au trimestre.',
      'Choisissez votre logiciel depuis sa fiche.',
    ],
    resultat: 'Un logiciel est indiqué comme « votre logiciel » dans votre tableau de bord.',
    checklist: ['J’ai renseigné mes préférences', 'J’ai comparé au moins deux offres', 'J’ai choisi mon logiciel'],
    depannage: [
      { q: 'Aucune offre ne couvre tous mes besoins', r: 'Retirez un besoin à la fois pour voir lequel élimine le plus d’offres, puis demandez à l’éditeur s’il existe un forfait supérieur.' },
      { q: 'Le tarif est sur devis', r: 'Demandez un devis écrit avec la durée d’engagement et les frais de mise en service avant de comparer.' },
    ],
    ecran: { titre: 'Explorateur SŌMA', zones: ['Vos préférences', 'Compatibilité expliquée', 'Bouton « Choisir ce logiciel »'] },
  },
  {
    num: 2, titre: 'Créer mon espace',
    intention: 'Ouvrir votre compte et donner à votre studio son nom, son adresse et son image.',
    instructions: [
      'Créez votre compte sur le site de l’éditeur avec une adresse e-mail professionnelle.',
      'Saisissez le nom du studio, l’adresse et le fuseau horaire Europe/Paris.',
      'Ajoutez votre logo et une photo du studio, puis une courte présentation.',
    ],
    resultat: 'La page publique de votre studio affiche votre nom, votre adresse et votre photo.',
    checklist: ['Compte créé', 'Nom, adresse et fuseau horaire saisis', 'Logo et photo ajoutés'],
    depannage: [
      { q: 'Je ne reçois pas l’e-mail de confirmation', r: 'Vérifiez les courriers indésirables, puis renvoyez l’e-mail depuis la page de connexion.' },
      { q: 'Les horaires s’affichent décalés', r: 'Le fuseau horaire du compte est sans doute incorrect : corrigez-le dans les paramètres généraux.' },
    ],
    ecran: { titre: 'Paramètres du studio', zones: ['Nom du studio', 'Fuseau horaire', 'Photo de couverture'] },
  },
  {
    num: 3, titre: 'Configurer mon studio',
    intention: 'Décrire vos salles, vos professeurs et vos formules avant de créer les cours.',
    instructions: [
      'Créez votre salle, ou vos salles, avec leur capacité (par exemple 8 reformers).',
      'Invitez vos professeurs et donnez à chacun les droits adaptés.',
      'Créez vos formules : séance à l’unité, carnet de 10, abonnement et inscription au trimestre si l’outil le permet.',
      'Connectez votre compte de paiement (souvent Stripe) et vérifiez vos coordonnées bancaires.',
    ],
    resultat: 'Vos formules apparaissent avec leur prix, et le paiement en ligne est marqué comme actif.',
    checklist: ['Salle et capacité créées', 'Professeurs invités', 'Formules créées', 'Paiement en ligne activé'],
    depannage: [
      { q: 'L’inscription au trimestre n’existe pas', r: 'Vérifiez si l’outil propose un abonnement à durée fixe ; sinon, c’est peut-être une limite du forfait : notez-la pour l’équipe SŌMA.' },
      { q: 'Le compte Stripe est en attente', r: 'Stripe demande parfois une pièce d’identité ou un justificatif : terminez la vérification depuis votre tableau Stripe.' },
    ],
    ecran: { titre: 'Formules et tarifs', zones: ['Carnet de 10 séances', 'Inscription au trimestre', 'Statut du paiement'] },
  },
  {
    num: 4, titre: 'Ajouter mon premier cours',
    intention: 'Créer un cours qui se répète chaque semaine, avec le bon nombre de places.',
    instructions: [
      'Créez un type de cours, par exemple « Reformer débutant · 50 min ».',
      'Planifiez-le chaque semaine au même horaire, sur la période voulue.',
      'Fixez la capacité à 8 places et associez le professeur et la salle.',
      'Indiquez les formules acceptées pour ce cours.',
    ],
    resultat: 'Le cours apparaît chaque semaine dans le planning, avec 8 places disponibles.',
    checklist: ['Type de cours créé', 'Répétition hebdomadaire réglée', 'Capacité de 8 places', 'Formules associées'],
    depannage: [
      { q: 'Le cours n’apparaît qu’une fois', r: 'La répétition n’est pas activée : modifiez la série plutôt que la séance seule.' },
      { q: 'La capacité est fausse', r: 'La capacité de la salle peut écraser celle du cours : vérifiez les deux.' },
    ],
    ecran: { titre: 'Planning', zones: ['Répéter chaque semaine', 'Capacité : 8', 'Professeur'] },
  },
  {
    num: 5, titre: 'Ouvrir les réservations',
    intention: 'Rendre votre planning visible et réservable par vos élèves.',
    instructions: [
      'Publiez le planning et activez la réservation en ligne.',
      'Réglez les délais : ouverture des réservations et limite d’annulation.',
      'Ajoutez le lien ou le widget du planning à votre site et à votre profil Instagram.',
    ],
    resultat: 'Depuis une fenêtre de navigation privée, le cours est visible et le bouton « Réserver » est actif.',
    checklist: ['Planning publié', 'Délais de réservation et d’annulation réglés', 'Lien ajouté au site'],
    depannage: [
      { q: 'Le bouton « Réserver » est grisé', r: 'La réservation n’est peut-être pas encore ouverte pour cette date, ou aucune formule n’est associée au cours.' },
      { q: 'Le widget ne s’affiche pas sur mon site', r: 'Certains constructeurs de sites bloquent le code intégré : utilisez plutôt un simple lien vers la page publique.' },
    ],
    ecran: { titre: 'Page publique', zones: ['Planning visible', 'Bouton Réserver', 'Lien à partager'] },
  },
  {
    num: 6, titre: 'Vérifier ma première réservation',
    intention: 'Faire réserver un élève test et vérifier le parcours de bout en bout.',
    instructions: [
      'Créez un élève fictif avec une autre adresse e-mail.',
      'Réservez le bon créneau depuis son compte, et payez si le cours est payant.',
      'Vérifiez côté studio : la place est occupée et l’élève apparaît dans la liste.',
      'Annulez la réservation test pour libérer la place.',
    ],
    resultat: 'Le cours affiche 7 places sur 8, l’élève test reçoit sa confirmation, puis la place se libère à l’annulation.',
    checklist: ['Élève fictif créé', 'Créneau réservé côté élève', 'Réservation visible côté studio', 'Place libérée après annulation'],
    depannage: [
      { q: 'L’élève ne reçoit pas de confirmation', r: 'Vérifiez que les e-mails automatiques sont activés et l’adresse de l’élève test.' },
      { q: 'Le paiement test échoue', r: 'En mode réel, un paiement test est débité : utilisez un cours gratuit ou le mode test de votre prestataire.' },
    ],
    ecran: { titre: 'Liste des inscrits', zones: ['7 places sur 8', 'Élève test', 'Annuler la réservation'] },
  },
];

/** Étape du studio miniature (1 à 5) selon les étapes terminées. */
export function etapeStudio(faites: number[]): number {
  const fait = (n: number) => faites.includes(n);
  if (fait(6)) return 5;
  if (fait(4) && fait(5)) return 4;
  if (fait(2) && fait(3)) return 3;
  if (fait(1)) return 2;
  return 1;
}

export const STADES_STUDIO = [
  { stade: 1, titre: 'Un studio baigné de lumière', texte: 'Vous définissez vos besoins.' },
  { stade: 2, titre: 'Les reformers arrivent', texte: 'Vous avez choisi votre logiciel.' },
  { stade: 3, titre: 'Le studio s’habille', texte: 'Votre espace et vos formules sont prêts.' },
  { stade: 4, titre: 'L’accueil ouvre', texte: 'Votre premier cours est réservable.' },
  { stade: 5, titre: 'Le studio prend vie', texte: 'Votre première réservation est vérifiée.' },
];

export const CITATIONS = [
  'Les grandes aventures commencent par un premier mouvement.',
  'Un pas après l’autre, le souffle trouve son rythme.',
  'Ce qui se construit lentement tient longtemps.',
  'La clarté naît souvent d’une seule décision.',
  'Le calme est aussi une façon d’avancer.',
  'Chaque détail réglé aujourd’hui est un souci de moins demain.',
  'Un studio, c’est d’abord une promesse faite à ses élèves.',
];
