import type { OrganizationProfile } from '../types/content';

/**
 * Fichier central des informations de l'organisation.
 * Modifiez uniquement les champs marqués `null` lorsque les données officielles
 * sont confirmées. Ne saisissez jamais d'informations supposées ou fictives.
 */
export const organization: OrganizationProfile = {
  name: 'West-O',
  placeholderName: 'West-O',
  acronym: null,
  mission:
    'Aider les personnes dans le besoin et les personnes victimes de catastrophes naturelles.',
  missionDetail:
    'Ce site a pour objectif de présenter de manière claire, digne et vérifiable nos actions réalisées sur le terrain, afin d’informer les communautés, les bénévoles, les partenaires et le public.',
  location: 'Gonaïves, Haïti',
  countryCode: 'HT',
  interventionArea: 'Gonaïves et ses environs (détails de couverture à préciser)',
  foundedYear: null,
  legalStatus: null,
  approachDetails: null,
  contactPerson: {
    fullName: 'Marius Gueston',
    role: 'Coordonnateur',
  },
  phones: [
    {
      display: '(+509) 44216499',
      href: 'tel:+50944216499',
    },
    {
      display: '4165232',
      href: null,
      note: 'Numéro affiché tel que transmis ; format à 8 chiffres à confirmer avant activation du lien d’appel.',
    },
  ],
  email: 'sixorteils3@gmail.com',
  streetAddress: null,
  hours: null,
  logo: {
    src: '/assets/aistudio/FB_IMG_1683355258531_a2235fb8.jpg',
    alt: 'Logo officiel de West-O',
    authorized: true,
  },
  socialLinks: [
    // Exemple à décommenter uniquement avec une URL officielle vérifiée :
    // { label: 'Facebook', url: 'https://...', verified: true },
  ],
};

/** Retourne le nom public affiché ou l'indication temporaire si non renseigné. */
export function getOrganizationDisplayName(): string {
  return organization.name ?? organization.placeholderName;
}

/** Retourne uniquement les réseaux sociaux vérifiés et renseignés. */
export function getVerifiedSocialLinks() {
  return organization.socialLinks.filter((link) => link.verified && link.url.trim().length > 0);
}
