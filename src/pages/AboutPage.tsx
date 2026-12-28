import { sectionIllustrations } from '../data/illustrations';
import { getOrganizationDisplayName, organization } from '../data/organization';
import { IllustrativeFigure, LogoSlot } from '../components/MediaPlaceholder';
import { TeamAndPartnersSection } from '../components/OptionalSections';
import { RevealSection, SectionShareButton } from '../components/SectionMotion';
import { ToCompleteNote } from '../components/ToCompleteNote';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const displayName = getOrganizationDisplayName();

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  const identityRows: Array<{ label: string; value: React.ReactNode }> = [
    {
      label: 'Nom officiel',
      value: organization.name ? (
        <span className="font-medium text-[#172026]">{organization.name}</span>
      ) : (
        <ToCompleteNote label="Nom de l’organisation à compléter" />
      ),
    },
    {
      label: 'Sigle',
      value: organization.acronym ? (
        <span className="text-[#172026]">{organization.acronym}</span>
      ) : (
        <ToCompleteNote label="À compléter si applicable" />
      ),
    },
    {
      label: 'Mission',
      value: <span className="text-[#172026]">{organization.mission}</span>,
    },
    {
      label: 'Localisation',
      value: <span className="text-[#172026]">{organization.location}</span>,
    },
    {
      label: 'Zone d’intervention',
      value: <span className="text-[#172026]">{organization.interventionArea}</span>,
    },
    {
      label: 'Année de création',
      value: organization.foundedYear ? (
        <span className="tabular-nums text-[#172026]">{organization.foundedYear}</span>
      ) : (
        <ToCompleteNote label="À compléter" />
      ),
    },
    {
      label: 'Statut juridique / enregistrement',
      value: organization.legalStatus ? (
        <span className="text-[#172026]">{organization.legalStatus}</span>
      ) : (
        <ToCompleteNote label="À compléter après confirmation" />
      ),
    },
    {
      label: 'Personne de contact',
      value: (
        <span className="text-[#172026]">
          {organization.contactPerson.fullName} — {organization.contactPerson.role}
        </span>
      ),
    },
    {
      label: 'Adresse e-mail officielle',
      value: organization.email ? (
        <a href={`mailto:${organization.email}`} className="text-[#1b4332] hover:underline">
          {organization.email}
        </a>
      ) : (
        <ToCompleteNote label="Adresse e-mail à compléter" />
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <RevealSection id="presentation" immediate className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-sm font-medium text-[#4a555e]">À propos</p>
          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-display mt-3 text-4xl font-medium tracking-tight text-[#172026] outline-none sm:text-5xl"
          >
            Une présence de proximité fondée sur la transparence.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4a555e] sm:text-lg">
            {organization.mission} Basée à {organization.location}, l’organisation privilégie une
            information factuelle, respectueuse des personnes accompagnées et exempte de toute
            exagération.
          </p>
          <div className="mt-6">
            <SectionShareButton
              title="À propos de West-O — Gonaïves, Haïti"
              path="/a-propos"
              anchorId="presentation"
            />
          </div>
        </div>

        <div className="flex items-start lg:col-span-4 lg:justify-end">
          <LogoSlot logo={organization.logo} organizationName={displayName} />
        </div>
      </RevealSection>

      {/* Approche et zone */}
      <RevealSection
        id="approche"
        ariaLabelledBy="approche-titre"
        className="grid items-start gap-10 border-t border-[#dce0da] pt-14 lg:grid-cols-12"
      >
        <div className="space-y-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="approche-titre" className="font-display text-2xl font-medium text-[#172026]">
              Approche et éthique de publication
            </h2>
            <SectionShareButton
              title="Approche et éthique — West-O"
              path="/a-propos"
              anchorId="approche"
            />
          </div>
          <IllustrativeFigure
            src={sectionIllustrations.about.src}
            alt={sectionIllustrations.about.alt}
            caption={sectionIllustrations.about.caption}
            aspectClass="aspect-[4/3]"
          />
        </div>
        <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[#4a555e] lg:col-span-7 lg:pt-12">
          {organization.approachDetails ? (
            <p className="text-[#172026]">{organization.approachDetails}</p>
          ) : (
            <p>
              <ToCompleteNote
                label="Présentation détaillée de l’approche à compléter"
                detail="décrire ici les étapes concrètes d’évaluation des besoins, de coordination locale et de suivi."
              />
            </p>
          )}
          <p>
            Par souci de dignité et de protection de la vie privée, aucune photographie, citation
            ou identité de bénéficiaire n’est publiée sans autorisation appropriée. Les
            réalisations présentées sur ce site sont documentées au fur et à mesure de leur
            validation par la coordination.
          </p>
        </div>
      </RevealSection>

      {/* Fiche signalétique transparente */}
      <RevealSection
        id="informations-generales"
        ariaLabelledBy="fiche-org-titre"
        className="border-t border-[#dce0da] pt-14"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <h2 id="fiche-org-titre" className="font-display text-2xl font-medium text-[#172026]">
              Informations générales
            </h2>
            <p className="mt-2 text-sm text-[#4a555e]">
              Les champs entre crochets indiquent des informations qui n’ont pas encore été fournies
              et ne sont donc pas complétées par défaut.
            </p>
          </div>
          <SectionShareButton
            title="Informations générales — West-O"
            path="/a-propos"
            anchorId="informations-generales"
          />
        </div>

        <dl className="mt-8 divide-y divide-[#dce0da] border-y border-[#dce0da]">
          {identityRows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
            >
              <dt className="text-sm font-medium text-[#4a555e] sm:col-span-4">{row.label}</dt>
              <dd className="text-sm leading-relaxed sm:col-span-8">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <a
            href="/contact"
            onClick={(e) => handleNavClick(e, '/contact')}
            className="inline-flex min-h-[44px] items-center bg-[#1b4332] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
          >
            Contacter la coordination
          </a>
        </div>
      </RevealSection>

      {/* Sections facultatives (masquées si vides) */}
      <TeamAndPartnersSection />
    </div>
  );
}
