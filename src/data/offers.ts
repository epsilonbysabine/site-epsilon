// Catalogue des offres : une seule source pour l'accueil, la page Prestations et les sommaires de page.
export interface Offer {
  title: string;
  text: string;
  href: string;
}
export interface OfferGroup {
  id: string;
  label: string;
  intro: string;
  href: string;
  image: string;
  imageAlt: string;
  items: Offer[];
}

export const offerGroups: OfferGroup[] = [
  {
    id: 'particuliers',
    label: 'Sportifs, étudiants, artistes',
    intro: 'Préparation mentale individuelle et ateliers',
    href: '/preparation-mentale',
    image: '/images/album-7.jpg',
    imageAlt: 'Atelier de préparation mentale avec des sportifs',
    items: [
      { title: 'Séances de préparation mentale', text: 'Un accompagnement sur mesure, qui commence par le Profil de performance, pour développer votre mental et performer au quotidien.', href: '/preparation-mentale#seances' },
      { title: 'Audios de préparation mentale', text: '12 thèmes en 3 niveaux, avec ou sans suivi. Disponibles au premier trimestre 2027.', href: '/audios' },
      { title: 'Ateliers pour sportifs', text: 'Repartir avec des outils pour mieux gérer son stress et ses émotions, à l’entraînement comme en compétition. 7 thèmes au fil de la saison.', href: '/ateliers-preparation-mentale' },
      { title: 'Ateliers pour étudiants', text: 'Repartir avec des outils pour réviser sereinement et aborder examens et oraux avec confiance. 8 thèmes au fil de l’année.', href: '/ateliers-etudiants' },
      { title: 'Ateliers pour parents', text: 'Mieux comprendre ce que vit votre enfant et trouver votre juste place pour l’accompagner, sans ajouter de pression. 4 thèmes au choix.', href: '/atelier-parents' },
      { title: 'Ateliers chez vous', text: 'Entre amis ou en famille, chez vous : chacun repart avec des outils concrets à utiliser au quotidien. 10 thèmes au choix.', href: '/ateliers-chez-vous' },
    ],
  },
  {
    id: 'entreprises',
    label: 'Entreprises',
    intro: 'Dirigeants, managers et équipes',
    href: '/coach-entreprise',
    image: '/images/album-5.jpg',
    imageAlt: "Sabine Djaouane avec l'équipe d'une entreprise cliente",
    items: [
      { title: 'Entretien de parcours professionnel', text: 'Externalisez vos entretiens obligatoires.', href: '/entretien-professionnel' },
      { title: 'Coaching individuel et d’équipe', text: 'Stress, cohésion, communication, accompagnement du changement.', href: '/coach-entreprise#coaching' },
      { title: 'Retour au travail après un burn-out', text: 'Accompagner la reprise, en lien avec le manager.', href: '/coach-entreprise#burn-out' },
      { title: 'Réunions efficaces', text: 'En finir avec la réunionite qui désengage.', href: '/coach-entreprise#reunions' },
      { title: 'Créativité et innovation', text: 'Ateliers, brainstorming et formations pour vos équipes.', href: '/creativite-innovation' },
      { title: 'Formations', text: 'Préparation mentale, créativité et communication, management et PNL, gestion du stress. Pour les entreprises et les écoles post-bac.', href: '/formations' },
    ],
  },
];
