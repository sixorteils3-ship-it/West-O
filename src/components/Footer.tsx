import { getOrganizationDisplayName, getVerifiedSocialLinks, organization } from '../data/organization';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const displayName = getOrganizationDisplayName();
  const socialLinks = getVerifiedSocialLinks();

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-20 border-t border-[#dce0da] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-medium text-[#172026]">
              {organization.name ? displayName : '[Nom de l’organisation à compléter]'}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4a555e]">
              {organization.mission}
            </p>
            <p className="mt-3 text-sm text-[#4a555e]">{organization.location}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#172026]">Navigation</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4a555e]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#172026] hover:underline"
                >
                  Accueil
                </a>
              </li>
              <li>
                <a
                  href="/a-propos"
                  onClick={(e) => handleLinkClick(e, '/a-propos')}
                  className="hover:text-[#172026] hover:underline"
                >
                  À propos
                </a>
              </li>
              <li>
                <a
                  href="/actions"
                  onClick={(e) => handleLinkClick(e, '/actions')}
                  className="hover:text-[#172026] hover:underline"
                >
                  Nos actions
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="hover:text-[#172026] hover:underline"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#172026]">Contact</h2>
            <div className="mt-3 space-y-2 text-sm text-[#4a555e]">
              <p className="text-[#172026]">
                {organization.contactPerson.fullName}, {organization.contactPerson.role.toLowerCase()}
              </p>
              <p className="tabular-nums">
                {organization.phones.map((phone, idx) => (
                  <span key={phone.display}>
                    {idx > 0 ? ' / ' : ''}
                    {phone.href ? (
                      <a href={phone.href} className="hover:text-[#172026] hover:underline">
                        {phone.display}
                      </a>
                    ) : (
                      <span>{phone.display}</span>
                    )}
                  </span>
                ))}
              </p>
              <p>
                {organization.email ? (
                  <a
                    href={`mailto:${organization.email}`}
                    className="hover:text-[#172026] hover:underline"
                  >
                    {organization.email}
                  </a>
                ) : (
                  <span className="text-[#6e4502]">[Adresse e-mail à compléter]</span>
                )}
              </p>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-5">
                <h3 className="text-xs font-semibold text-[#172026]">Réseaux officiels</h3>
                <ul className="mt-2 flex flex-wrap gap-4 text-sm text-[#4a555e]">
                  {socialLinks.map((social) => (
                    <li key={social.url}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#172026] hover:underline"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#eef0ec] pt-6 text-xs text-[#626e77] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="tabular-nums">{new Date().getFullYear()}</span>{' '}
            {organization.name ? displayName : 'Organisation humanitaire — Gonaïves, Haïti'}.
          </p>
          <p>Informations présentées selon les données confirmées par la coordination.</p>
        </div>
      </div>
    </footer>
  );
}
