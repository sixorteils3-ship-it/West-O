export interface SectionIllustration {
  src: string;
  alt: string;
  caption: string;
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
