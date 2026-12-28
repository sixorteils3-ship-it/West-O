import { getAuthorizedNews, getAuthorizedPartners, getAuthorizedTeam } from '../data/optionalSections';

/**
 * Sections facultatives automatiquement masquées tant qu'aucune donnée
 * vérifiée et autorisée (`publicationAuthorized: true`) n'a été saisie.
 */
export function TeamAndPartnersSection() {
  const team = getAuthorizedTeam();
  const partners = getAuthorizedPartners();

  if (team.length === 0 && partners.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="equipe-partenaires-titre" className="border-t border-[#dce0da] pt-16">
      <h2
        id="equipe-partenaires-titre"
        className="font-display text-2xl font-medium text-[#172026] sm:text-3xl"
      >
        Équipe et partenaires
      </h2>

      {team.length > 0 && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-[#172026]">Équipe</h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.id} className="border border-[#dce0da] bg-white p-5">
                <p className="font-medium text-[#172026]">{member.fullName}</p>
                <p className="mt-1 text-sm text-[#4a555e]">{member.role}</p>
                {member.bio ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#4a555e]">{member.bio}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}

      {partners.length > 0 && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-[#172026]">Partenaires</h3>
          <div className="mt-5 divide-y divide-[#dce0da] border-y border-[#dce0da]">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-medium text-[#172026]">{partner.name}</p>
                  <p className="text-sm text-[#4a555e]">{partner.relationship}</p>
                </div>
                {partner.website ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 whitespace-nowrap text-sm font-medium text-[#1b4332] hover:underline"
                  >
                    Site officiel
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function NewsSection() {
  const news = getAuthorizedNews();

  if (news.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="actualites-titre" className="border-t border-[#dce0da] pt-16">
      <h2
        id="actualites-titre"
        className="font-display text-2xl font-medium text-[#172026] sm:text-3xl"
      >
        Actualités publiées
      </h2>
      <div className="mt-8 divide-y divide-[#dce0da] border-y border-[#dce0da]">
        {news.map((item) => (
          <article key={item.id} className="py-6">
            <p className="text-xs tabular-nums text-[#626e77]">{item.dateLabel}</p>
            <h3 className="font-display mt-1.5 text-xl font-medium text-[#172026]">{item.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4a555e]">{item.summary}</p>
            {item.content ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#172026]">
                {item.content}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
