import type { NewsItem, Partner, TeamMember } from '../types/content';

/**
 * SECTIONS FACULTATIVES
 * Ces sections restent automatiquement masquées sur le site public tant
 * qu'aucune entrée vérifiée et autorisée (`publicationAuthorized: true`) n'y est ajoutée.
 */

export const teamMembers: TeamMember[] = [
  // Exemple (décommenter uniquement avec nom, rôle confirmé et autorisation) :
  // {
  //   id: 'membre-1',
  //   fullName: 'Prénom Nom',
  //   role: 'Rôle confirmé',
  //   publicationAuthorized: true,
  // },
];

export const partners: Partner[] = [
  // Exemple (décommenter uniquement avec autorisation explicite du partenaire) :
  // {
  //   id: 'partenaire-1',
  //   name: 'Nom du partenaire',
  //   relationship: 'Nature de la collaboration confirmée',
  //   publicationAuthorized: true,
  // },
];

export const newsItems: NewsItem[] = [
  // Exemple (ne jamais créer de faux articles) :
  // {
  //   id: 'communique-1',
  //   title: 'Titre de la publication réelle',
  //   dateLabel: 'Date exacte',
  //   summary: 'Résumé factuel de la nouvelle.',
  //   publicationAuthorized: true,
  // },
];

export function getAuthorizedTeam(): TeamMember[] {
  return teamMembers.filter((m) => m.publicationAuthorized);
}

export function getAuthorizedPartners(): Partner[] {
  return partners.filter((p) => p.publicationAuthorized);
}

export function getAuthorizedNews(): NewsItem[] {
  return newsItems.filter((n) => n.publicationAuthorized);
}
