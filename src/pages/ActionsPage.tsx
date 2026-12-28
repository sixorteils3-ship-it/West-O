import { useMemo, useState } from 'react';
import { getPublishedActions, templateExampleActions } from '../data/actions';
import { sectionIllustrations } from '../data/illustrations';
import { ActionCard } from '../components/ActionCard';
import { FoodSupportIllustrations } from '../components/FoodSupportIllustrations';
import { IllustrativeFigure } from '../components/MediaPlaceholder';
import { NewsSection } from '../components/OptionalSections';
import { RevealSection, SectionShareButton } from '../components/SectionMotion';
import { NoticeBanner } from '../components/ToCompleteNote';

interface ActionsPageProps {
  onNavigate: (path: string) => void;
}

export function ActionsPage({ onNavigate }: ActionsPageProps) {
  const publishedActions = getPublishedActions();
  const hasPublished = publishedActions.length > 0;
  const [showTemplateExamples, setShowTemplateExamples] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleActions = useMemo(() => {
    if (hasPublished) return publishedActions;
    return showTemplateExamples ? templateExampleActions : [];
  }, [hasPublished, publishedActions, showTemplateExamples]);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const action of visibleActions) {
      if (action.category && action.category.trim().length > 0) {
        unique.add(action.category.trim());
      }
    }
    return Array.from(unique);
  }, [visibleActions]);

  // N'afficher les filtres que lorsque le nombre de catégories le justifie.
  const shouldShowFilters = categories.length >= 2;

  const filteredActions = useMemo(() => {
    if (!shouldShowFilters || selectedCategory === 'all') {
      return visibleActions;
    }
    return visibleActions.filter((action) => action.category === selectedCategory);
  }, [selectedCategory, shouldShowFilters, visibleActions]);

  const handleToggleExamples = () => {
    setShowTemplateExamples((prev) => !prev);
    setSelectedCategory('all');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <RevealSection id="actions-intro" immediate className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#4a555e]">Réalisations</p>
          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-display mt-3 text-4xl font-medium tracking-tight text-[#172026] outline-none sm:text-5xl"
          >
            Nos actions documentées.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4a555e] sm:text-lg">
            Chaque fiche présente les faits confirmés d’une intervention : période, lieu, besoin
            identifié, activités menées, résultats documentés et photographies autorisées lorsqu’elles
            sont disponibles.
          </p>
        </div>
        <div className="shrink-0">
          <SectionShareButton
            title="Actions et réalisations — West-O"
            path="/actions"
            anchorId="galerie-actions"
          />
        </div>
      </RevealSection>

      {!hasPublished && (
        <RevealSection id="galerie-actions" className="space-y-6">
          <div className="grid items-center gap-8 border border-[#dce0da] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-medium text-[#172026]">
                Aucune réalisation réelle n’est encore enregistrée
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4a555e] sm:text-base">
                Conformément à notre engagement de transparence, aucun projet inventé n’est publié
                dans cette galerie. Dès que des fiches vérifiées seront ajoutées dans les données du
                site, elles apparaîtront automatiquement ici.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleToggleExamples}
                  aria-expanded={showTemplateExamples}
                  className="inline-flex min-h-[44px] items-center border border-[#1b4332] bg-white px-5 py-2.5 text-sm font-medium text-[#1b4332] transition-colors hover:bg-[#e9f0ec]"
                >
                  {showTemplateExamples
                    ? 'Masquer les gabarits d’exemple'
                    : 'Aperçu du format de fiche (exemples fictifs)'}
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <IllustrativeFigure
                src={sectionIllustrations.actions.src}
                alt={sectionIllustrations.actions.alt}
                caption={sectionIllustrations.actions.caption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {showTemplateExamples && (
            <NoticeBanner
              title="Mode aperçu de structure — exemples fictifs"
              description="Les cartes ci-dessous illustrent uniquement la mise en page et le fonctionnement des filtres. Elles ne correspondent à aucune intervention réelle et sont masquées par défaut."
            />
          )}
        </RevealSection>
      )}

      {visibleActions.length > 0 && (
        <RevealSection
          id={hasPublished ? 'galerie-actions' : 'apercu-fiches'}
          ariaLabel="Liste des fiches d’action"
          className="space-y-8"
        >
          {shouldShowFilters && (
            <div
              role="group"
              aria-label="Filtrer par catégorie"
              className="flex flex-wrap items-center gap-2 border-b border-[#dce0da] pb-5"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`min-h-[40px] shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#1b4332] text-white'
                    : 'border border-[#dce0da] bg-white text-[#4a555e] hover:border-[#172026] hover:text-[#172026]'
                }`}
              >
                Toutes ({visibleActions.length})
              </button>
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1b4332] text-white'
                        : 'border border-[#dce0da] bg-white text-[#4a555e] hover:border-[#172026] hover:text-[#172026]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          {filteredActions.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredActions.map((action) => (
                <ActionCard key={action.slug} action={action} onNavigate={onNavigate} />
              ))}
            </div>
          ) : (
            <div className="border border-[#dce0da] bg-white p-8 text-center">
              <p className="text-sm text-[#4a555e]">
                Aucune fiche ne correspond à la catégorie sélectionnée.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="mt-4 inline-flex min-h-[40px] items-center border border-[#bfc6be] px-4 py-2 text-sm font-medium text-[#172026] hover:bg-[#eef0ec]"
              >
                Réinitialiser le filtre
              </button>
            </div>
          )}
        </RevealSection>
      )}

      <FoodSupportIllustrations path="/actions" anchorId="appui-alimentaire" />

      <NewsSection />
    </div>
  );
}
