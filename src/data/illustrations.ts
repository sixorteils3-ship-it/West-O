export interface SectionIllustration {
  src: string;
  alt: string;
  caption: string;
  imgClassName?: string;
}

/**
 * Images d’illustration inspirées d’Haïti (paysages côtiers, architecture,
 * solidarité locale et vie quotidienne), ajoutées pour habiller chaque section.
 * Elles ne constituent pas des preuves documentaires d’interventions de West-O :
 * remplacez-les par vos photographies réelles et autorisées dès qu’elles sont prêtes.
 */
export const sectionIllustrations = {
  hero: {
    src: '/src/assets/images/haiti_artibonite_valley_1798391862389.jpg',
    alt: 'Vue lumineuse d’une baie côtière et de mornes dorés rappelant la région de l’Artibonite et des Gonaïves en Haïti',
    caption: 'Image d’illustration — littoral et mornes inspirés de l’Artibonite, Haïti.',
  },
  about: {
    src: '/src/assets/images/haiti_northern_coast_boats_1798391863978.jpg',
    alt: 'Barques traditionnelles en bois au bord de la mer au lever du jour sur la côte haïtienne, avec montagnes en arrière-plan',
    caption: 'Image d’illustration — côte et embarcations traditionnelles en Haïti.',
  },
  actions: {
    src: '/src/assets/images/haiti_harvest_solidarity_1798391863364.jpg',
    alt: 'Paniers tressés de mangues, bananes plantains et sacs de riz et de pois rouges haïtiens disposés sur un banc en bois',
    caption: 'Image d’illustration — denrées locales haïtiennes (à remplacer par vos photos autorisées d’actions réelles).',
  },
  principles: {
    src: '/src/assets/images/haiti_clean_water_courtyard_1798391864206.jpg',
    alt: 'Cour haïtienne ensoleillée avec carafe d’eau claire, cruche peinte, serviettes propres et volets à persiennes',
    caption: 'Image d’illustration — cour haïtienne évoquant l’eau potable, le soin et la dignité.',
  },
  contact: {
    src: '/src/assets/images/haiti_gingerbread_veranda_1798391862214.jpg',
    alt: 'Véranda d’inspiration gingerbread haïtienne en bois travaillé, chaises à bascule et bougainvilliers ensoleillés',
    caption: 'Image d’illustration — architecture traditionnelle et accueil en Haïti.',
  },
  communityRain: {
    src: '/src/assets/images/haiti_children_playing_rain_1798469777373.jpg',
    alt: 'Trois enfants haïtiens habillés courant et jouant joyeusement sous une pluie tropicale ensoleillée devant des maisons pastel',
    caption: 'Image d’illustration — moment de joie sous la pluie en Haïti (scène fictive, ne représente pas des bénéficiaires réels).',
  },
  streetTapTap: {
    src: '/src/assets/images/haiti_tap_tap_street_1798471639601.jpg',
    alt: 'Camionnette traditionnelle haïtienne peinte (tap-tap) transportant des passagers dans une rue ensoleillée bordée de maisons pastel et de collines',
    caption: 'Image d’illustration — camionnette (tap-tap) et passagers dans une rue haïtienne.',
  },
  streetMotos: {
    src: '/src/assets/images/haiti_moto_taxi_street_1798471640842.jpg',
    alt: 'Motos-taxis circulant dans une rue ensoleillée en Haïti devant des commerces pastel et des palmiers',
    caption: 'Image d’illustration — déplacements quotidiens à moto en Haïti.',
  },
  streetVendors: {
    src: '/src/assets/images/haiti_street_vendors_market_1798471639660.jpg',
    alt: 'Marchands ambulants haïtiens présentant mangues, plantains, oranges, avocats, chapeaux, tissus et paniers tressés sous des parasols',
    caption: 'Image d’illustration — marchands ambulants et commerce local dans la rue en Haïti.',
  },
} satisfies Record<string, SectionIllustration>;

export const haitiHeritageGallery: SectionIllustration[] = [
  {
    src: '/src/assets/images/haiti_citadelle_laferriere_1798472725043.jpg',
    alt: 'Illustration de la Citadelle Laferrière perchée sur un sommet montagneux brumeux dans le nord d’Haïti au lever du soleil',
    caption: 'Image d’illustration — Citadelle Laferrière, Nord d’Haïti.',
  },
  {
    src: '/src/assets/images/haiti_artibonite_rice_fields_1798472726768.jpg',
    alt: 'Illustration de rizières verdoyantes en terrasses dans la vallée de l’Artibonite à l’aube avec palmiers royaux',
    caption: 'Image d’illustration — Rizières de la vallée de l’Artibonite.',
    imgClassName: 'scale-[1.04]',
  },
  {
    src: '/src/assets/images/haiti_bassin_bleu_waterfall_1798472726609.jpg',
    alt: 'Illustration d’une cascade et d’un bassin turquoise entourés de végétation tropicale évoquant Bassin Bleu en Haïti',
    caption: 'Image d’illustration — Cascade turquoise inspirée de Bassin Bleu.',
  },
  {
    src: '/src/assets/images/haiti_iron_market_architecture_1798472727178.jpg',
    alt: 'Illustration d’un marché historique en fer forgé rouge et crème inspiré du Marché en Fer en Haïti',
    caption: 'Image d’illustration — Architecture inspirée du Marché en Fer.',
  },
  {
    src: '/src/assets/images/haiti_metal_art_craft_1798472727316.jpg',
    alt: 'Illustration d’une sculpture haïtienne en métal découpé à la main inspirée de l’artisanat de Croix-des-Bouquets',
    caption: 'Image d’illustration — Art du métal découpé, savoir-faire haïtien.',
  },
  {
    src: '/src/assets/images/haiti_haitian_coast_cove_1798472727962.jpg',
    alt: 'Illustration d’une anse côtière paisible en Haïti bordée de cocotiers et d’une barque sur le sable',
    caption: 'Image d’illustration — Littoral et cocotiers d’Haïti.',
  },
];

/**
 * Illustrations de préparation et distribution de kits alimentaires en Haïti.
 * Ces visuels sont fictifs et purement illustratifs : ils ne représentent pas
 * des distributions documentées de West-O et doivent être remplacés par des
 * photographies réelles et autorisées dès qu’elles sont disponibles.
 */
export const foodDistributionIllustrations: SectionIllustration[] = [
  {
    src: '/src/assets/images/haiti_food_kit_packing_1798482501854.jpg',
    alt: 'Illustration de bénévoles préparant calmement des cartons de riz, pois rouges, huile et pâtes dans une cour ombragée en Haïti',
    caption: 'Image d’illustration — Préparation organisée de kits alimentaires (scène fictive).',
  },
  {
    src: '/src/assets/images/haiti_food_kit_distribution_table_1798482502236.jpg',
    alt: 'Illustration d’un point de distribution ordonné sous une bâche dans un quartier modeste en Haïti, avec sacs alimentaires et bidons d’eau',
    caption: 'Image d’illustration — Point de distribution communautaire sous abri (scène fictive).',
  },
  {
    src: '/src/assets/images/haiti_food_kit_contents_1798482502564.jpg',
    alt: 'Illustration du contenu type d’un kit alimentaire familial : riz, pois rouges, farine de maïs, huile, pâtes, sel, sucre et bouteilles d’eau',
    caption: 'Image d’illustration — Exemple de contenu d’un kit alimentaire familial.',
  },
  {
    src: '/src/assets/images/haiti_food_kit_handoff_dignity_1798482503176.jpg',
    alt: 'Illustration vue de dos d’un bénévole remettant respectueusement un sac alimentaire à un résident dans une cour en Haïti',
    caption: 'Image d’illustration — Remise respectueuse d’un sac alimentaire (scène fictive).',
  },
];
