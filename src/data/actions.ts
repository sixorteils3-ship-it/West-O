import type { HumanitarianAction } from '../types/content';

/**
 * RÉALISATIONS RÉELLES ET VÉRIFIÉES
 * ---------------------------------------------------------------------------
 * Laissez ce tableau vide tant que vous n'avez pas ajouté de fiches réelles
 * validées (titre, lieu, période, description factuelle, activités, résultats
 * vérifiés et photos autorisées).
 *
 * Exemple de fiche à copier-coller lorsque vous serez prêt :
 *
 * {
 *   slug: 'nom-court-sans-espaces',
 *   status: 'publiee',
 *   title: 'Titre factuel de l’action réalisée',
 *   category: 'Secours d’urgence',
 *   location: 'Quartier ou commune, Gonaïves',
 *   dateLabel: 'Mois Année',
 *   summary: 'Résumé court et factuel (1 à 2 phrases).',
 *   needAddressed: 'Description précise du besoin constaté.',
 *   activities: ['Activité menée 1', 'Activité menée 2'],
 *   documentedResults: ['Résultat vérifié et documenté'],
 *   sourceNote: 'Référence interne ou document de suivi (facultatif).',
 *   photos: [
 *     {
 *       src: '/assets/actions/exemple-photo.jpg',
 *       alt: 'Description précise de la photo pour l’accessibilité',
 *       caption: 'Légende factuelle (date et lieu si utiles).',
 *       credit: 'Crédit photo autorisé',
 *       authorized: true,
 *     },
 *   ],
 * }
 */
export const publishedActions: HumanitarianAction[] = [];

/**
 * GABARITS D'EXEMPLE (STRICTEMENT FICTIFS)
 * ---------------------------------------------------------------------------
 * Ces deux entrées ne sont JAMAIS affichées comme de vraies réalisations.
 * Elles servent uniquement à visualiser la structure d'une future fiche
 * lorsque l'utilisateur clique volontairement sur « Aperçu du format de fiche ».
 */
export const templateExampleActions: HumanitarianAction[] = [
  {
    slug: 'modele-intervention-urgence',
    status: 'modele_exemple',
    title: '[Exemple fictif] Intervention d’appui après intempéries',
    category: 'Secours d’urgence',
    location: '[Lieu à préciser, ex. secteur de Gonaïves]',
    dateLabel: '[Date ou période à préciser]',
    summary:
      'Gabarit illustratif montrant comment présenter brièvement une intervention réalisée, sans chiffres ni promesses non documentés.',
    needAddressed:
      '[À compléter : décrire de manière factuelle et respectueuse le besoin identifié sur le terrain.]',
    activities: [
      '[Activité réellement effectuée — exemple : recensement des besoins prioritaires]',
      '[Activité réellement effectuée — exemple : organisation logistique avec les relais locaux]',
    ],
    documentedResults: [
      '[À compléter uniquement avec des résultats vérifiés et appuyés par un suivi interne]',
    ],
    sourceNote: '[Optionnel : préciser le document de référence ou le compte rendu associé.]',
    photos: [],
  },
  {
    slug: 'modele-soutien-communautaire',
    status: 'modele_exemple',
    title: '[Exemple fictif] Action d’accompagnement de proximité',
    category: 'Aide de proximité',
    location: '[Lieu à préciser]',
    dateLabel: '[Période à préciser]',
    summary:
      'Deuxième gabarit illustrant le filtrage automatique par catégorie dès que plusieurs actions publiées existent.',
    needAddressed:
      '[À compléter : situation à laquelle cette action répondait, sans exposition de données personnelles.]',
    activities: [
      '[Activité concrète 1 à renseigner]',
      '[Activité concrète 2 à renseigner]',
    ],
    documentedResults: [],
    sourceNote: null,
    photos: [],
  },
];

/** Retourne uniquement les actions réelles marquées comme publiées. */
export function getPublishedActions(): HumanitarianAction[] {
  return publishedActions.filter((action) => action.status === 'publiee');
}
