import { useState } from 'react';
import { ArrowRight, Maximize2, Phone } from 'lucide-react';
import { getPublishedActions } from '../data/actions';
import { haitiHeritageGallery, sectionIllustrations } from '../data/illustrations';
import { getOrganizationDisplayName, organization } from '../data/organization';
import { ActionCard } from '../components/ActionCard';
import { FoodSupportIllustrations } from '../components/FoodSupportIllustrations';
import { IllustrativeFigure, LogoSlot } from '../components/MediaPlaceholder';
import { NewsSection } from '../components/OptionalSections';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { RevealSection, SectionShareButton } from '../components/SectionMotion';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const COMMITMENTS = [
  {
    index: '01.',
    title: 'Actions vérifiables',
    description:
      'Chaque intervention publiée précise sa période, son lieu, le besoin identifié, les activités menées et les résultats réellement documentés.',
  },
  {
    index: '02.',
    title: 'Dignité et respect',
    description:
      'Les témoignages, noms ou photographies ne sont diffusés qu’avec l’autorisation nécessaire, sans jamais exposer ni exploiter la détresse des personnes aidées.',
  },
  {
    index: '03.',
    title: 'Transparence complète',
    description:
      'Aucune donnée manquante n’est remplacée par des chiffres, partenaires ou contenus fictifs. Chaque champ en attente reste clairement identifié.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const publishedActions = getPublishedActions();
  const displayName = getOrganizationDisplayName();
  const primaryPhone = organization.phones.find((p) => p.href);
  const [heritageLightboxIndex, setHeritageLightboxIndex] = useState<number | null>(null);

  const heritageLightboxPhotos = haitiHeritageGallery.map((item) => ({
    src: item.src,
    alt: item.alt,
    caption: item.caption,
    authorized: true,
  }));

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="space-y-20">
      {/* Héros éditorial */}
      <RevealSection
        id="mission"
        immediate
        className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20"
      >
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#4a555e]">{organization.location}</p>
            <h1
              id="main-heading"
              tabIndex={-1}
              className="font-display mt-4 text-4xl font-medium leading-[1.12] tracking-tight text-[#172026] outline-none sm:text-5xl"
            >
              Aider les personnes dans le besoin et les victimes de catastrophes naturelles.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4a555e] sm:text-lg">
              {organization.missionDetail}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/actions"
                onClick={(e) => handleNavClick(e, '/actions')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap bg-[#1b4332] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
              >
                <span>Découvrir nos actions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border border-[#bfc6be] bg-white px-6 py-3 text-sm font-medium text-[#172026] transition-colors hover:border-[#172026] hover:bg-[#eef0ec]"
              >
                Prendre contact
              </a>
              <SectionShareButton
                title="Mission de West-O — Gonaïves, Haïti"
                path="/"
                anchorId="mission"
              />
            </div>
          </div>

          <aside
            aria-label="Fiche d’identité synthétique de l’organisation"
            className="flex flex-col justify-between border border-[#dce0da] bg-white p-7 sm:p-8 lg:col-span-5"
          >
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:flex-col lg:items-start">
              <LogoSlot logo={organization.logo} organizationName={displayName} />
              <div>
                <p className="text-xs font-medium text-[#626e77]">Identité de l’organisation</p>
                <p className="font-display mt-1 text-2xl font-medium text-[#172026]">
                  {organization.name ? displayName : '[Nom à compléter]'}
                </p>
                {organization.acronym ? (
                  <p className="mt-0.5 text-sm text-[#4a555e]">{organization.acronym}</p>
                ) : null}
              </div>
            </div>

            <dl className="mt-8 space-y-3 border-t border-[#eef0ec] pt-6 text-sm">
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <dt className="text-[#626e77]">Coordination</dt>
                <dd className="font-medium text-[#172026]">
                  {organization.contactPerson.fullName}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <dt className="text-[#626e77]">Localisation</dt>
                <dd className="font-medium text-[#172026]">{organization.location}</dd>
              </div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <dt className="text-[#626e77]">Téléphone</dt>
                <dd className="font-medium tabular-nums text-[#172026]">
                  {organization.phones.map((p, idx) => (
                    <span key={p.display}>
                      {idx > 0 ? ' / ' : ''}
                      {p.href ? (
                        <a href={p.href} className="hover:text-[#1b4332] hover:underline">
                          {p.display}
                        </a>
                      ) : (
                        p.display
                      )}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <dt className="text-[#626e77]">E-mail</dt>
                <dd>
                  {organization.email ? (
                    <a
                      href={`mailto:${organization.email}`}
                      className="font-medium text-[#172026] hover:text-[#1b4332] hover:underline"
                    >
                      {organization.email}
                    </a>
                  ) : (
                    <span className="text-[#6e4502]">[À compléter]</span>
                  )}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Visuel d’illustration principal */}
        <IllustrativeFigure
          src={sectionIllustrations.hero.src}
          alt={sectionIllustrations.hero.alt}
          caption={sectionIllustrations.hero.caption}
          aspectClass="aspect-[16/9] lg:aspect-[21/9]"
          className="mt-10"
        />

        {/* Bandeau de repères factuels */}
        <div className="mt-10 grid gap-6 border-y border-[#dce0da] py-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#626e77]">Zone d’intervention</p>
            <p className="mt-1 text-sm font-medium text-[#172026]">{organization.location}</p>
          </div>
          <div>
            <p className="text-xs text-[#626e77]">Personne de contact</p>
            <p className="mt-1 text-sm font-medium text-[#172026]">
              {organization.contactPerson.fullName}, {organization.contactPerson.role.toLowerCase()}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#626e77]">Réalisations publiées</p>
            <p className="mt-1 text-sm font-medium tabular-nums text-[#172026]">
              {publishedActions.length > 0
                ? `${publishedActions.length} ${publishedActions.length > 1 ? 'actions documentées' : 'action documentée'}`
                : 'En cours de documentation'}
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Section Nos actions */}
      <RevealSection
        id="actions-realisees"
        ariaLabelledBy="accueil-actions-titre"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="accueil-actions-titre"
              className="font-display text-3xl font-medium tracking-tight text-[#172026]"
            >
              Nos actions et réalisations
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4a555e] sm:text-base">
              Seules les interventions confirmées et documentées par l’organisation sont publiées
              dans cette galerie.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <SectionShareButton
              title="Nos actions et réalisations — West-O"
              path="/"
              anchorId="actions-realisees"
            />
            <a
              href="/actions"
              onClick={(e) => handleNavClick(e, '/actions')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#1b4332] hover:underline"
            >
              <span>Accéder à la galerie</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {publishedActions.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedActions.slice(0, 3).map((action) => (
              <ActionCard key={action.slug} action={action} onNavigate={onNavigate} />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid items-center gap-8 border border-[#dce0da] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-medium text-[#172026] sm:text-2xl">
                Aucune réalisation publiée pour le moment
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4a555e] sm:text-base">
                Cet espace est prêt à accueillir les fiches vérifiées de nos interventions (titre,
                date, lieu, besoin identifié, activités menées, résultats documentés et photos
                autorisées). Aucun projet fictif n’est affiché comme réel.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="/actions"
                  onClick={(e) => handleNavClick(e, '/actions')}
                  className="inline-flex min-h-[44px] items-center border border-[#bfc6be] bg-[#f8f8f6] px-5 py-2.5 text-sm font-medium text-[#172026] transition-colors hover:border-[#172026]"
                >
                  Consulter le format des fiches
                </a>
                <a
                  href="/a-propos"
                  onClick={(e) => handleNavClick(e, '/a-propos')}
                  className="text-sm font-medium text-[#1b4332] hover:underline"
                >
                  En savoir plus sur notre approche
                </a>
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
        )}
      </RevealSection>

      {/* Illustrations d'appui alimentaire */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FoodSupportIllustrations path="/" anchorId="appui-alimentaire" />
      </div>

      {/* Engagements éditoriaux */}
      <RevealSection
        id="engagements"
        ariaLabelledBy="engagements-titre"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="border-t border-[#dce0da] pt-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="engagements-titre"
              className="font-display text-3xl font-medium tracking-tight text-[#172026]"
            >
              Nos principes de publication
            </h2>
            <SectionShareButton
              title="Principes de publication — West-O"
              path="/"
              anchorId="engagements"
            />
          </div>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <IllustrativeFigure
                src={sectionIllustrations.principles.src}
                alt={sectionIllustrations.principles.alt}
                caption={sectionIllustrations.principles.caption}
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="divide-y divide-[#dce0da] border-y border-[#dce0da] lg:col-span-7">
              {COMMITMENTS.map((item) => (
                <div key={item.index} className="py-5 first:pt-5 last:pb-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium tabular-nums text-[#626e77]">
                      {item.index}
                    </span>
                    <h3 className="font-display text-xl font-medium text-[#172026]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#4a555e]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Vie communautaire en Haïti (illustration) */}
      <RevealSection
        id="vie-communautaire"
        ariaLabelledBy="vie-communautaire-titre"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="border-t border-[#dce0da] pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="vie-communautaire-titre"
                  className="font-display text-3xl font-medium tracking-tight text-[#172026]"
                >
                  Vie communautaire en Haïti
                </h2>
                <SectionShareButton
                  title="Vie communautaire en Haïti — West-O"
                  path="/"
                  anchorId="vie-communautaire"
                />
              </div>
              <p className="text-sm leading-relaxed text-[#4a555e] sm:text-base">
                Au-delà de la réponse aux urgences et aux catastrophes naturelles, notre engagement
                s’inscrit dans le quotidien des familles et des communautés haïtiennes, avec le
                souci constant de préserver la dignité, l’espoir et la joie de vivre.
              </p>
              <p className="text-xs leading-relaxed text-[#626e77]">
                Visuel purement illustratif : aucune identité ni scène de détresse réelle n’est
                exposée sur ce site.
              </p>
            </div>
            <div className="lg:col-span-7">
              <IllustrativeFigure
                src={sectionIllustrations.communityRain.src}
                alt={sectionIllustrations.communityRain.alt}
                caption={sectionIllustrations.communityRain.caption}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <IllustrativeFigure
              src={sectionIllustrations.streetTapTap.src}
              alt={sectionIllustrations.streetTapTap.alt}
              caption={sectionIllustrations.streetTapTap.caption}
              aspectClass="aspect-[4/3]"
            />
            <IllustrativeFigure
              src={sectionIllustrations.streetMotos.src}
              alt={sectionIllustrations.streetMotos.alt}
              caption={sectionIllustrations.streetMotos.caption}
              aspectClass="aspect-[4/3]"
            />
            <IllustrativeFigure
              src={sectionIllustrations.streetVendors.src}
              alt={sectionIllustrations.streetVendors.alt}
              caption={sectionIllustrations.streetVendors.caption}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </RevealSection>

      {/* Patrimoine et paysages d’Haïti (galerie illustrative agrandissable) */}
      <RevealSection
        id="patrimoine-haiti"
        ariaLabelledBy="patrimoine-haiti-titre"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="border-t border-[#dce0da] pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2
                id="patrimoine-haiti-titre"
                className="font-display text-3xl font-medium tracking-tight text-[#172026]"
              >
                Patrimoine et paysages d’Haïti
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a555e] sm:text-base">
                Une sélection visuelle inspirée du nord, de l’Artibonite et du sud du pays :
                histoire, agriculture, nature et artisanat. Cliquez sur une image pour l’agrandir.
              </p>
            </div>
            <SectionShareButton
              title="Patrimoine et paysages d’Haïti — West-O"
              path="/"
              anchorId="patrimoine-haiti"
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {haitiHeritageGallery.map((item, index) => (
              <div key={item.src} className="group">
                <button
                  type="button"
                  onClick={() => setHeritageLightboxIndex(index)}
                  aria-label={`Agrandir : ${item.caption}`}
                  className="relative block w-full text-left focus-visible:outline-2"
                >
                  <IllustrativeFigure
                    src={item.src}
                    alt={item.alt}
                    caption={item.caption}
                    aspectClass="aspect-[4/3]"
                    imgClassName={`${item.imgClassName ?? ''} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 bg-[#172026]/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Agrandir</span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {heritageLightboxIndex !== null && (
        <PhotoLightbox
          photos={heritageLightboxPhotos}
          currentIndex={heritageLightboxIndex}
          onClose={() => setHeritageLightboxIndex(null)}
          onSelectIndex={setHeritageLightboxIndex}
        />
      )}

      {/* Actualités facultatives (masquées tant qu'aucun article réel n'existe) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <NewsSection />
      </div>

      {/* Appel au contact */}
      <RevealSection
        id="contact-coordination"
        ariaLabelledBy="contact-bandeau-titre"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-8 border border-[#dce0da] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="contact-bandeau-titre"
                className="font-display text-2xl font-medium text-[#172026] sm:text-3xl"
              >
                Contacter la coordination
              </h2>
              <SectionShareButton
                title="Contacter West-O — Gonaïves, Haïti"
                path="/"
                anchorId="contact-coordination"
              />
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4a555e] sm:text-base">
              Pour toute demande d’information, de collaboration ou de renseignement sur nos
              actions à Gonaïves, vous pouvez joindre{' '}
              <span className="font-medium text-[#172026]">
                {organization.contactPerson.fullName}
              </span>{' '}
              ({organization.contactPerson.role.toLowerCase()}).
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {primaryPhone?.href ? (
                <a
                  href={primaryPhone.href}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#1b4332] px-5 py-2.5 text-sm font-medium tabular-nums text-white transition-colors hover:bg-[#143326]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{primaryPhone.display}</span>
                </a>
              ) : null}
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap border border-[#bfc6be] bg-white px-5 py-2.5 text-sm font-medium text-[#172026] transition-colors hover:border-[#172026]"
              >
                Voir toutes les coordonnées
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <IllustrativeFigure
              src={sectionIllustrations.contact.src}
              alt={sectionIllustrations.contact.alt}
              caption={sectionIllustrations.contact.caption}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
