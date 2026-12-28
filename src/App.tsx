import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getPublishedActions, templateExampleActions } from './data/actions';
import { getOrganizationDisplayName, organization } from './data/organization';
import { AboutPage } from './pages/AboutPage';
import { ActionDetailPage } from './pages/ActionDetailPage';
import { ActionsPage } from './pages/ActionsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { updatePageSeo } from './utils/seo';

interface RouteState {
  pathname: string;
  search: string;
  hash: string;
}

function readCurrentRoute(): RouteState {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => readCurrentRoute());

  const navigate = useCallback((target: string) => {
    const url = new URL(target, window.location.origin);
    if (url.pathname === window.location.pathname && url.search === window.location.search) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setRoute({ pathname: url.pathname, search: url.search, hash: url.hash });

    if (url.hash) {
      window.requestAnimationFrame(() => {
        const targetEl = document.getElementById(url.hash.slice(1));
        targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });

    window.requestAnimationFrame(() => {
      const heading = document.getElementById('main-heading');
      heading?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    if (!route.hash) return;
    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(route.hash.slice(1));
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [route.hash, route.pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const parsedRoute = useMemo(() => {
    const normalized =
      route.pathname.length > 1 && route.pathname.endsWith('/')
        ? route.pathname.slice(0, -1)
        : route.pathname;
    const params = new URLSearchParams(route.search);
    const isTemplatePreview = params.get('apercu') === 'modele';

    if (normalized === '/' || normalized === '') {
      return { page: 'home' as const, slug: null, isTemplatePreview: false };
    }
    if (normalized === '/a-propos') {
      return { page: 'about' as const, slug: null, isTemplatePreview: false };
    }
    if (normalized === '/actions') {
      return { page: 'actions' as const, slug: null, isTemplatePreview: false };
    }
    if (normalized.startsWith('/actions/')) {
      const slug = decodeURIComponent(normalized.slice('/actions/'.length));
      return { page: 'action-detail' as const, slug, isTemplatePreview };
    }
    if (normalized === '/contact') {
      return { page: 'contact' as const, slug: null, isTemplatePreview: false };
    }
    return { page: 'not-found' as const, slug: null, isTemplatePreview: false };
  }, [route.pathname, route.search]);

  useEffect(() => {
    const orgLabel = organization.name ? getOrganizationDisplayName() : 'Organisation humanitaire — Gonaïves';

    if (parsedRoute.page === 'home') {
      updatePageSeo({
        title: `${orgLabel} | Aide humanitaire à Gonaïves, Haïti`,
        description:
          'Mission, engagements de transparence et actions vérifiables auprès des personnes dans le besoin et des victimes de catastrophes naturelles à Gonaïves, Haïti.',
        path: '/',
      });
    } else if (parsedRoute.page === 'about') {
      updatePageSeo({
        title: `À propos | ${orgLabel}`,
        description:
          'Présentation de la mission, de la zone d’intervention à Gonaïves (Haïti) et des informations confirmées de l’organisation.',
        path: '/a-propos',
      });
    } else if (parsedRoute.page === 'actions') {
      updatePageSeo({
        title: `Nos actions et réalisations | ${orgLabel}`,
        description:
          'Galerie documentée des actions réalisées auprès des personnes dans le besoin et des victimes de catastrophes naturelles.',
        path: '/actions',
      });
    } else if (parsedRoute.page === 'action-detail' && parsedRoute.slug) {
      const action =
        getPublishedActions().find((a) => a.slug === parsedRoute.slug) ??
        (parsedRoute.isTemplatePreview
          ? templateExampleActions.find((a) => a.slug === parsedRoute.slug)
          : undefined);
      updatePageSeo({
        title: action ? `${action.title} | ${orgLabel}` : `Fiche introuvable | ${orgLabel}`,
        description: action
          ? action.summary
          : 'La fiche demandée n’est pas publiée ou n’existe pas.',
        path: route.pathname,
      });
    } else if (parsedRoute.page === 'contact') {
      updatePageSeo({
        title: `Contact | ${orgLabel}`,
        description:
          'Coordonnées confirmées de Marius Gueston, coordonnateur, à Gonaïves, Haïti.',
        path: '/contact',
      });
    } else {
      updatePageSeo({
        title: `Page introuvable | ${orgLabel}`,
        description: 'La page demandée n’existe pas.',
        path: route.pathname,
      });
    }
  }, [parsedRoute, route.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f8f6] text-[#172026]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#1b4332] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header currentPath={route.pathname} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {parsedRoute.page === 'home' && <HomePage onNavigate={navigate} />}
        {parsedRoute.page === 'about' && <AboutPage onNavigate={navigate} />}
        {parsedRoute.page === 'actions' && <ActionsPage onNavigate={navigate} />}
        {parsedRoute.page === 'action-detail' && parsedRoute.slug && (
          <ActionDetailPage
            slug={parsedRoute.slug}
            isTemplatePreviewRequested={parsedRoute.isTemplatePreview}
            onNavigate={navigate}
          />
        )}
        {parsedRoute.page === 'contact' && <ContactPage />}
        {parsedRoute.page === 'not-found' && (
          <section className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:px-8">
            <div className="border border-[#dce0da] bg-white p-8 sm:p-10">
              <p className="text-sm font-medium text-[#4a555e]">Erreur 404</p>
              <h1
                id="main-heading"
                tabIndex={-1}
                className="font-display mt-2 text-3xl font-medium text-[#172026] outline-none"
              >
                Page introuvable
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#4a555e]">
                L’adresse demandée ne correspond à aucune page du site.
              </p>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="mt-6 inline-flex min-h-[44px] items-center bg-[#1b4332] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#143326]"
              >
                Revenir à l’accueil
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
