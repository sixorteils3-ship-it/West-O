export interface OrganizationLogo {
  /** Chemin vers le fichier image autorisé (ex. "/assets/logo.svg" ou "/assets/logo.png"). */
  src: string;
  /** Texte alternatif décrivant le logo. */
  alt: string;
  /** Confirmation que le logo appartient bien à l'organisation et peut être affiché. */
  authorized: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
  /** Ne définir sur true que pour un lien officiel vérifié. */
  verified: boolean;
}

export interface PhoneEntry {
  display: string;
  /** Format international E.164 pour le lien tel: (null si le numéro doit être confirmé). */
  href: string | null;
  note?: string;
}

export interface OrganizationProfile {
  /** Nom officiel de l'organisation. Laisser null tant qu'il n'est pas confirmé. */
  name: string | null;
  /** Libellé temporaire affiché lorsque name est null. */
  placeholderName: string;
  /** Sigle éventuel. Laisser null tant qu'il n'est pas confirmé. */
  acronym: string | null;
  mission: string;
  missionDetail: string;
  location: string;
  countryCode: string;
  /** Zone d'intervention confirmée. */
  interventionArea: string;
  /** Historique ou année de création. Laisser null tant que non confirmé. */
  foundedYear: string | null;
  /** Statut juridique / enregistrement officiel. Laisser null tant que non confirmé. */
  legalStatus: string | null;
  /** Approche / méthodologie confirmée. Laisser null pour afficher le champ à compléter. */
  approachDetails: string | null;
  contactPerson: {
    fullName: string;
    /** Conserver uniquement le rôle confirmé. */
    role: string;
  };
  phones: PhoneEntry[];
  /** Adresse e-mail officielle. Laisser null tant qu'elle n'est pas fournie. */
  email: string | null;
  /** Adresse postale complète. Laisser null tant qu'elle n'est pas fournie. */
  streetAddress: string | null;
  /** Horaires de contact. Laisser null tant qu'ils ne sont pas confirmés. */
  hours: string | null;
  logo: OrganizationLogo | null;
  /** Liens vers les réseaux sociaux officiels vérifiés uniquement. */
  socialLinks: SocialLink[];
}

export interface ActionPhoto {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  /** Obligatoire : n'afficher une photo que si l'autorisation de publication est acquise. */
  authorized: boolean;
}

export type ActionStatus = 'publiee' | 'modele_exemple';

export interface HumanitarianAction {
  /** Identifiant unique utilisé pour l'URL : /actions/<slug>. */
  slug: string;
  /**
   * "publiee" : action réelle, documentée et validée pour affichage public.
   * "modele_exemple" : exemple de format uniquement (jamais affiché comme une vraie action).
   */
  status: ActionStatus;
  title: string;
  category: string | null;
  location: string | null;
  dateLabel: string | null;
  summary: string;
  /** Besoin identifié auquel l'action répondait. */
  needAddressed: string | null;
  /** Liste des activités réellement menées. */
  activities: string[];
  /** Résultats vérifiés et documentés uniquement. */
  documentedResults: string[];
  /** Référence ou source de vérification (rapport, procès-verbal, etc.). */
  sourceNote: string | null;
  /** Photos autorisées uniquement. */
  photos: ActionPhoto[];
}

export interface TeamMember {
  id: string;
  fullName: string;
  role: string;
  bio?: string;
  /** Obligatoire : accord explicite de la personne pour publication publique. */
  publicationAuthorized: boolean;
}

export interface Partner {
  id: string;
  name: string;
  relationship: string;
  website?: string;
  publicationAuthorized: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  dateLabel: string;
  summary: string;
  content?: string;
  publicationAuthorized: boolean;
}
