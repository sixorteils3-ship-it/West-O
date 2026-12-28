import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { sectionIllustrations } from '../data/illustrations';
import { organization } from '../data/organization';
import { IllustrativeFigure } from '../components/MediaPlaceholder';
import { RevealSection, SectionShareButton } from '../components/SectionMotion';
import { NoticeBanner, ToCompleteNote } from '../components/ToCompleteNote';

export function ContactPage() {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedPhone(value);
      window.setTimeout(() => setCopiedPhone(null), 2500);
    } catch {
      setCopiedPhone(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <RevealSection id="contact-intro" immediate className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#4a555e]">Contact</p>
          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-display mt-3 text-4xl font-medium tracking-tight text-[#172026] outline-none sm:text-5xl"
          >
            Joindre la coordination.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4a555e] sm:text-lg">
            Les coordonnées ci-dessous correspondent exclusivement aux informations confirmées. Vous
            pouvez contacter directement{' '}
            <span className="font-medium text-[#172026]">{organization.contactPerson.fullName}</span>,{' '}
            {organization.contactPerson.role.toLowerCase()}.
          </p>
          <div className="mt-6">
            <SectionShareButton
              title="Coordonnées de West-O — Gonaïves, Haïti"
              path="/contact"
              anchorId="coordonnees"
            />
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
      </RevealSection>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Coordonnées directes */}
        <RevealSection
          id="coordonnees"
          ariaLabelledBy="coordonnees-titre"
          className="space-y-8 border border-[#dce0da] bg-white p-7 sm:p-9 lg:col-span-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="coordonnees-titre" className="font-display text-2xl font-medium text-[#172026]">
                Coordonnées vérifiées
              </h2>
              <p className="mt-1.5 text-sm text-[#4a555e]">
                {organization.contactPerson.fullName} — {organization.contactPerson.role}
              </p>
            </div>
            <SectionShareButton
              title="Coordonnées vérifiées — West-O"
              path="/contact"
              anchorId="coordonnees"
            />
          </div>

          <div className="divide-y divide-[#eef0ec]">
            {/* Téléphones */}
            <div className="py-5 first:pt-0">
              <div className="flex items-center gap-2 text-sm font-medium text-[#172026]">
                <Phone className="h-4 w-4 text-[#1b4332]" aria-hidden="true" />
                <span>Téléphone</span>
              </div>
              <ul className="mt-3 space-y-3">
                {organization.phones.map((phone) => (
                  <li key={phone.display} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      {phone.href ? (
                        <a
                          href={phone.href}
                          className="text-base font-medium tabular-nums text-[#1b4332] hover:underline"
                        >
                          {phone.display}
                        </a>
                      ) : (
                        <span className="text-base font-medium tabular-nums text-[#172026]">
                          {phone.display}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopy(phone.display)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#dce0da] px-3 py-1.5 text-xs font-medium text-[#172026] transition-colors hover:bg-[#eef0ec]"
                      >
                        {copiedPhone === phone.display ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1b4332]" aria-hidden="true" />
                            <span>Copié</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copier</span>
                          </>
                        )}
                      </button>
                    </div>
                    {phone.note ? (
                      <p className="text-xs leading-relaxed text-[#6e4502]">{phone.note}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
              <p className="sr-only" aria-live="polite">
                {copiedPhone ? `Numéro ${copiedPhone} copié dans le presse-papiers.` : ''}
              </p>
            </div>

            {/* E-mail */}
            <div className="py-5">
              <div className="flex items-center gap-2 text-sm font-medium text-[#172026]">
                <Mail className="h-4 w-4 text-[#1b4332]" aria-hidden="true" />
                <span>Adresse e-mail</span>
              </div>
              <div className="mt-2">
                {organization.email ? (
                  <a
                    href={`mailto:${organization.email}`}
                    className="text-base text-[#1b4332] hover:underline"
                  >
                    {organization.email}
                  </a>
                ) : (
                  <ToCompleteNote
                    label="Adresse e-mail à compléter"
                    detail="aucun lien mailto n’est activé tant qu’une adresse officielle n’est pas fournie."
                  />
                )}
              </div>
            </div>

            {/* Localisation */}
            <div className="py-5 last:pb-0">
              <div className="flex items-center gap-2 text-sm font-medium text-[#172026]">
                <MapPin className="h-4 w-4 text-[#1b4332]" aria-hidden="true" />
                <span>Localisation</span>
              </div>
              <p className="mt-2 text-base text-[#172026]">{organization.location}</p>
              <p className="mt-2 text-sm">
                <span className="text-[#4a555e]">Adresse postale : </span>
                {organization.streetAddress ? (
                  <span className="text-[#172026]">{organization.streetAddress}</span>
                ) : (
                  <ToCompleteNote label="À compléter" />
                )}
              </p>
              <p className="mt-1.5 text-sm">
                <span className="text-[#4a555e]">Horaires de contact : </span>
                {organization.hours ? (
                  <span className="text-[#172026]">{organization.hours}</span>
                ) : (
                  <ToCompleteNote label="À compléter" />
                )}
              </p>
            </div>
          </div>
        </RevealSection>

        {/* Statut honnête du formulaire en ligne */}
        <RevealSection
          id="message-en-ligne"
          ariaLabelledBy="formulaire-statut-titre"
          delayMs={80}
          className="space-y-6 border border-[#dce0da] bg-white p-7 sm:p-9 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="formulaire-statut-titre"
              className="font-display text-2xl font-medium text-[#172026]"
            >
              Message en ligne
            </h2>
            <SectionShareButton
              title="Contacter West-O en ligne"
              path="/contact"
              anchorId="message-en-ligne"
            />
          </div>

          <NoticeBanner
            title="Formulaire non actif — aucun service de réception relié"
            description="Pour éviter de perdre votre message ou de simuler un envoi fictif, aucun bouton « Envoyer » n’est activé sur cette page. Merci d’utiliser le téléphone ou l’adresse e-mail confirmée ci-contre."
          />

          {organization.email && (
            <a
              href={`mailto:${organization.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#1b4332] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Écrire par e-mail</span>
            </a>
          )}

          <div className="space-y-4 text-sm leading-relaxed text-[#4a555e]">
            <h3 className="font-semibold text-[#172026]">
              Comment activer un véritable formulaire plus tard
            </h3>
            <p>
              Maintenant que l’adresse e-mail officielle est confirmée, deux solutions simples
              peuvent être branchées sans modifier le design du site :
            </p>
            <ol className="list-decimal space-y-2.5 pl-5">
              <li>
                <span className="font-medium text-[#172026]">
                  Serveur léger (route <code className="text-xs">/api/contact</code>)
                </span>{' '}
                : ajout d’un endpoint Express relié à un service d’envoi d’e-mails (Resend, Brevo
                ou SMTP) avec clé stockée uniquement dans les variables d’environnement serveur.
              </li>
              <li>
                <span className="font-medium text-[#172026]">Service de formulaire dédié</span> :
                connexion à un prestataire externe (ex. Formspree) configuré avec l’adresse de
                réception de l’organisation.
              </li>
            </ol>
            <p className="pt-2">
              <span className="font-medium text-[#172026]">Mesures prévues à l’activation :</span>{' '}
              validation des champs obligatoires (nom, contact, message), champ piège invisible
              anti-robot (<em>honeypot</em>) et limitation du nombre de soumissions par adresse IP.
            </p>
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
