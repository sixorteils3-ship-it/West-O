import { useState } from 'react';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import { getPublishedActions, templateExampleActions } from '../data/actions';
import { AuthorizedPhotoFrame } from '../components/MediaPlaceholder';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { RevealSection, SectionShareButton } from '../components/SectionMotion';
import { NoticeBanner } from '../components/ToCompleteNote';

interface ActionDetailPageProps {
  slug: string;
  isTemplatePreviewRequested: boolean;
  onNavigate: (path: string) => void;
}

export function ActionDetailPage({
  slug,
  isTemplatePreviewRequested,
  onNavigate,
}: ActionDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedMatch = getPublishedActions().find((item) => item.slug === slug);
  const templateMatch = isTemplatePreviewRequested
    ? templateExampleActions.find((item) => item.slug === slug)
    : undefined;
  const action = publishedMatch ?? templateMatch;

  const handleBack = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate('/actions');
  };

  if (!action) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:px-8">
        <a
          href="/actions"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4332] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux actions</span>
        </a>
        <div className="mt-8 border border-[#dce0da] bg-white p-8 sm:p-10">
          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-display text-3xl font-medium text-[#172026] outline-none"
          >
            Fiche introuvable
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4a555e]">
            Cette réalisation n’est pas publiée ou son adresse a été modifiée.
          </p>
        </div>
      </div>
    );
  }

  const isTemplate = action.status === 'modele_exemple';
  const authorizedPhotos = action.photos.filter((photo) => photo.authorized);

  const metadataItems: Array<{ label: string; value: string }> = [];
  if (action.category) metadataItems.push({ label: 'Catégorie', value: action.category });
  if (action.location) metadataItems.push({ label: 'Lieu', value: action.location });
  if (action.dateLabel) metadataItems.push({ label: 'Date / période', value: action.dateLabel });
  if (action.sourceNote) metadataItems.push({ label: 'Référence', value: action.sourceNote });

  return (
    <article className="mx-auto max-w-5xl space-y-12 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div>
        <a
          href="/actions"
          onClick={handleBack}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#1b4332] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux actions</span>
        </a>

        {isTemplate && (
          <div className="mt-6">
            <NoticeBanner
              title="Gabarit de démonstration — contenu fictif"
              description="Cette fiche illustre uniquement la présentation d’une future réalisation. Les champs entre crochets ne représentent aucun fait réel."
            />
          </div>
        )}

        <header className="mt-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-display max-w-3xl text-3xl font-medium leading-tight tracking-tight text-[#172026] outline-none sm:text-5xl"
            >
              {action.title}
            </h1>
            <SectionShareButton
              title={`${action.title} — West-O`}
              path={`/actions/${action.slug}`}
            />
          </div>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4a555e] sm:text-lg">
            {action.summary}
          </p>
        </header>

        {metadataItems.length > 0 && (
          <dl className="mt-8 grid gap-6 border-y border-[#dce0da] py-6 sm:grid-cols-2 lg:grid-cols-4">
            {metadataItems.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-medium text-[#626e77]">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-[#172026]">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* Contenu documentaire */}
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          {action.needAddressed && (
            <RevealSection id="besoin" ariaLabelledBy="besoin-titre">
              <h2 id="besoin-titre" className="font-display text-2xl font-medium text-[#172026]">
                Besoin auquel l’action répondait
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4a555e]">
                {action.needAddressed}
              </p>
            </RevealSection>
          )}

          {action.activities.length > 0 && (
            <RevealSection id="activites" ariaLabelledBy="activites-titre" delayMs={60}>
              <h2 id="activites-titre" className="font-display text-2xl font-medium text-[#172026]">
                Activités menées
              </h2>
              <ul className="mt-4 space-y-3 border-t border-[#dce0da] pt-4 text-base text-[#4a555e]">
                {action.activities.map((activity, idx) => (
                  <li key={`${activity}-${idx}`} className="flex items-start gap-3">
                    <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#626e77]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="leading-relaxed">{activity}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>
          )}

          {action.documentedResults.length > 0 && (
            <RevealSection id="resultats" ariaLabelledBy="resultats-titre" delayMs={100}>
              <h2 id="resultats-titre" className="font-display text-2xl font-medium text-[#172026]">
                Résultats documentés
              </h2>
              <ul className="mt-4 space-y-3 border-t border-[#dce0da] pt-4 text-base text-[#172026]">
                {action.documentedResults.map((result, idx) => (
                  <li key={`${result}-${idx}`} className="flex items-start gap-3">
                    <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#1b4332]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="leading-relaxed">{result}</span>
                  </li>
                ))}
              </ul>
            </RevealSection>
          )}
        </div>

        {/* Galerie photo autorisée */}
        <aside aria-labelledby="galerie-titre" className="space-y-4 lg:col-span-5">
          <h2 id="galerie-titre" className="font-display text-2xl font-medium text-[#172026]">
            Photographies
          </h2>
          {authorizedPhotos.length > 0 ? (
            <div className="space-y-6">
              {authorizedPhotos.map((photo, index) => (
                <figure key={`${photo.src}-${index}`} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group relative block w-full overflow-hidden text-left focus-visible:outline-2"
                    aria-label={`Agrandir la photo : ${photo.caption || photo.alt}`}
                  >
                    <AuthorizedPhotoFrame photo={photo} aspectClass="aspect-[4/3]" />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#172026]/80 px-2.5 py-1.5 text-xs font-medium text-white opacity-90 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Agrandir</span>
                    </span>
                  </button>
                  {(photo.caption || photo.credit) && (
                    <figcaption className="text-xs leading-relaxed text-[#4a555e]">
                      {photo.caption}
                      {photo.credit ? ` (Crédit : ${photo.credit})` : ''}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <AuthorizedPhotoFrame
                aspectClass="aspect-[4/3]"
                placeholderLabel="Aucune photo autorisée ajoutée"
                placeholderHint="Seules les photographies authentiques et autorisées seront publiées dans cette fiche."
              />
              <p className="text-xs leading-relaxed text-[#626e77]">
                Respect de la vie privée : les images sont publiées uniquement après vérification
                des autorisations nécessaires.
              </p>
            </div>
          )}
        </aside>
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={authorizedPhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={setLightboxIndex}
        />
      )}
    </article>
  );
}
