import { useEffect, useRef, useState } from 'react';
import { Check, Link2, Mail, MessageCircle, Share2 } from 'lucide-react';

interface RevealSectionProps {
  children: React.ReactNode;
  id?: string;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  className?: string;
  delayMs?: number;
  /** Pour les sections haut de page visibles immédiatement sans attente de défilement. */
  immediate?: boolean;
}

/**
 * Enveloppe de section avec animation discrète au défilement (opacity + transform).
 * Respecte prefers-reduced-motion et ne bloque jamais l'accès au contenu.
 */
export function RevealSection({
  children,
  id,
  ariaLabelledBy,
  ariaLabel,
  className = '',
  delayMs = 0,
  immediate = false,
}: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      style={delayMs > 0 && visible ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`scroll-mt-24 reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

interface SectionShareButtonProps {
  /** Titre court de la section partagée (ex. "Nos actions — West-O"). */
  title: string;
  /** Chemin de la page (ex. "/" ou "/a-propos"). */
  path: string;
  /** Ancre de section (ex. "actions"). */
  anchorId?: string;
  /** Libellé discret affiché sur le bouton. */
  label?: string;
}

/**
 * Bouton de partage sobre et animé pour chaque section :
 * copie du lien direct, partage natif mobile, WhatsApp et e-mail.
 */
export function SectionShareButton({
  title,
  path,
  anchorId,
  label = 'Partager',
}: SectionShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const buildShareUrl = () => {
    const base = typeof window !== 'undefined' ? window.location.origin : '';
    const hash = anchorId ? `#${anchorId}` : '';
    return `${base}${path}${hash}`;
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const handleCopy = async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    const url = buildShareUrl();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        setOpen(false);
      } catch {
        // Annulation par l'utilisateur : aucune erreur à afficher.
      }
    }
  };

  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const shareUrl = buildShareUrl();
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} — ${shareUrl}`)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
    `${title}\n${shareUrl}`,
  )}`;

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`${label} : ${title}`}
        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#dce0da] bg-white px-3 py-1.5 text-xs font-medium text-[#4a555e] transition-all hover:border-[#1b4332] hover:text-[#1b4332]"
      >
        {copied ? (
          <Check className="copy-feedback-in h-3.5 w-3.5 text-[#1b4332]" aria-hidden="true" />
        ) : (
          <Share2
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              open ? 'scale-110 text-[#1b4332]' : ''
            }`}
            aria-hidden="true"
          />
        )}
        <span>{copied ? 'Lien copié' : label}</span>
      </button>

      <span className="sr-only" aria-live="polite">
        {copied ? `Lien de la section « ${title} » copié dans le presse-papiers.` : ''}
      </span>

      {open && (
        <div
          role="menu"
          aria-label={`Options de partage pour ${title}`}
          className="share-popover absolute right-0 z-30 mt-2 w-52 border border-[#dce0da] bg-white p-1.5 shadow-sm"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleCopy}
            className="flex min-h-[40px] w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-[#172026] transition-colors hover:bg-[#eef0ec]"
          >
            {copied ? (
              <Check className="copy-feedback-in h-4 w-4 shrink-0 text-[#1b4332]" aria-hidden="true" />
            ) : (
              <Link2 className="h-4 w-4 shrink-0 text-[#4a555e]" aria-hidden="true" />
            )}
            <span>{copied ? 'Lien copié' : 'Copier le lien'}</span>
          </button>

          {supportsNativeShare && (
            <button
              type="button"
              role="menuitem"
              onClick={handleNativeShare}
              className="flex min-h-[40px] w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-[#172026] transition-colors hover:bg-[#eef0ec]"
            >
              <Share2 className="h-4 w-4 shrink-0 text-[#4a555e]" aria-hidden="true" />
              <span>Partager sur l’appareil</span>
            </button>
          )}

          <a
            role="menuitem"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex min-h-[40px] w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-[#172026] transition-colors hover:bg-[#eef0ec]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#4a555e]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            role="menuitem"
            href={emailHref}
            onClick={() => setOpen(false)}
            className="flex min-h-[40px] w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-[#172026] transition-colors hover:bg-[#eef0ec]"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#4a555e]" aria-hidden="true" />
            <span>E-mail</span>
          </a>
        </div>
      )}
    </div>
  );
}
