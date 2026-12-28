import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { foodDistributionIllustrations } from '../data/illustrations';
import { IllustrativeFigure } from './MediaPlaceholder';
import { PhotoLightbox } from './PhotoLightbox';
import { RevealSection, SectionShareButton } from './SectionMotion';
import { NoticeBanner } from './ToCompleteNote';

interface FoodSupportIllustrationsProps {
  /** Chemin de la page hôte pour le bouton de partage. */
  path: string;
  /** Identifiant d'ancre HTML unique sur la page. */
  anchorId?: string;
}

/**
 * Galerie illustrative réutilisable présentant des scènes respectueuses de
 * préparation et de distribution de kits alimentaires en Haïti.
 * Toujours accompagnée d'un avertissement explicite de transparence.
 */
export function FoodSupportIllustrations({
  path,
  anchorId = 'appui-alimentaire',
}: FoodSupportIllustrationsProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxPhotos = foodDistributionIllustrations.map((item) => ({
    src: item.src,
    alt: item.alt,
    caption: item.caption,
    authorized: true,
  }));

  return (
    <>
      <RevealSection
        id={anchorId}
        ariaLabelledBy={`${anchorId}-titre`}
        className="space-y-6 border-t border-[#dce0da] pt-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id={`${anchorId}-titre`}
              className="font-display text-2xl font-medium tracking-tight text-[#172026] sm:text-3xl"
            >
              Appui alimentaire en Haïti
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a555e] sm:text-base">
              Aperçu visuel respectueux de la préparation et de la distribution organisée de kits
              alimentaires dans des quartiers modestes. Cliquez sur une image pour l’agrandir.
            </p>
          </div>
          <SectionShareButton
            title="Appui alimentaire en Haïti — West-O"
            path={path}
            anchorId={anchorId}
          />
        </div>

        <NoticeBanner
          title="Images d’illustration — ne constituent pas des preuves d’interventions réelles"
          description="Ces quatre scènes sont des illustrations fictives destinées à illustrer le principe d’un appui alimentaire digne et organisé. Elles ne représentent ni des bénéficiaires ni des distributions documentées de West-O."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {foodDistributionIllustrations.map((item, index) => (
            <div key={item.src} className="group">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Agrandir : ${item.caption}`}
                className="relative block w-full text-left focus-visible:outline-2"
              >
                <IllustrativeFigure
                  src={item.src}
                  alt={item.alt}
                  caption={item.caption}
                  aspectClass="aspect-[4/3]"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 bg-[#172026]/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Agrandir</span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </RevealSection>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={lightboxPhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={setLightboxIndex}
        />
      )}
    </>
  );
}
