import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getOrganizationDisplayName, organization } from '../data/organization';

export interface NavItem {
  label: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Actions', path: '/actions' },
  { label: 'Contact', path: '/contact' },
];

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const displayName = getOrganizationDisplayName();
  const hasAuthorizedLogo = Boolean(
    organization.logo && organization.logo.authorized && organization.logo.src.trim(),
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dce0da] bg-[#f8f8f6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1 : Identité (une seule ligne) */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-medium tracking-tight text-[#172026] transition-colors hover:text-[#1b4332]"
        >
          {hasAuthorizedLogo && organization.logo ? (
            <img
              src={organization.logo.src}
              alt=""
              className="h-8 w-8 object-contain mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
          ) : null}
          <span>{organization.name ? displayName : '[Nom de l’organisation]'}</span>
        </a>

        {/* Zone 2 : Navigation principale (4 liens concis) */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#1b4332] text-[#172026]'
                    : 'border-transparent text-[#4a555e] hover:border-[#bfc6be] hover:text-[#172026]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : Action principale */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden shrink-0 whitespace-nowrap bg-[#1b4332] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#143326] md:inline-flex"
          >
            Nous contacter
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#dce0da] bg-white text-[#172026] transition-colors hover:bg-[#eef0ec] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile accessible */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-[#dce0da] bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#eef0ec]">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium ${
                    active ? 'text-[#1b4332]' : 'text-[#172026]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="text-xs font-normal text-[#4a555e]">Page actuelle</span>
                  ) : null}
                </a>
              );
            })}
          </div>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#1b4332] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
          >
            Nous contacter
          </a>
        </nav>
      )}
    </header>
  );
}
