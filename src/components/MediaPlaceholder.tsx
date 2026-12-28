import { useState } from 'react';
import { Image as ImageIcon, ShieldCheck } from 'lucide-react';
import type { ActionPhoto, OrganizationLogo } from '../types/content';

interface AuthorizedPhotoFrameProps {
  photo?: ActionPhoto | null;
  aspectClass?: string;
  placeholderLabel?: string;
  placeholderHint?: string;
  className?: string;
}

/**
 * Affiche une photo uniquement si son autorisation est confirmée et si le fichier
 * charge correctement. Sinon, présente un cadre sobre et explicite.
 */
export function AuthorizedPhotoFrame({
  photo,
  aspectClass = 'aspect-[4/3]',
  placeholderLabel = 'Emplacement photo autorisée',
  placeholderHint = 'À remplacer uniquement par une photographie authentique et autorisée de l’action.',
  className = '',
}: AuthorizedPhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const canRenderImage = Boolean(photo && photo.authorized && photo.src.trim() && !hasError);

  if (canRenderImage && photo) {
    return (
      <div className={`overflow-hidden bg-[#eef0ec] ${aspectClass} ${className}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${placeholderLabel}. ${placeholderHint}`}
      className={`flex flex-col items-center justify-center border border-dashed border-[#c5cbc3] bg-[#eef0ec] px-6 py-8 text-center ${aspectClass} ${className}`}
    >
      <ImageIcon className="mb-3 h-6 w-6 text-[#626e77]" aria-hidden="true" strokeWidth={1.5} />
      <p className="text-sm font-medium text-[#172026]">{placeholderLabel}</p>
      <p className="mt-1.5 max-w-[30ch] text-xs leading-relaxed text-[#4a555e]">
        {placeholderHint}
      </p>
    </div>
  );
}

interface LogoSlotProps {
  logo: OrganizationLogo | null;
  organizationName: string;
  size?: 'default' | 'compact';
}

/**
 * Emplacement réservé pour le logo officiel de l'organisation.
 * Ne fabrique aucun faux emblème tant qu'un fichier autorisé n'est pas fourni.
 */
export function LogoSlot({ logo, organizationName, size = 'default' }: LogoSlotProps) {
  const [hasError, setHasError] = useState(false);
  const canRenderLogo = Boolean(logo && logo.authorized && logo.src.trim() && !hasError);

  if (canRenderLogo && logo) {
    return (
      <div
        className={`flex items-center justify-center bg-white border border-[#dce0da] ${
          size === 'compact' ? 'h-16 w-16 p-2' : 'h-24 w-24 p-3 sm:h-28 sm:w-28'
        }`}
      >
        <img
          src={logo.src}
          alt={logo.alt || `Logo de ${organizationName}`}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="max-h-full max-w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label="Emplacement réservé pour le logo officiel de l’organisation (à fournir)"
      className={`flex flex-col items-center justify-center border border-dashed border-[#bfc6be] bg-white text-center ${
        size === 'compact'
          ? 'h-16 w-16 p-2'
          : 'aspect-square w-full max-w-[180px] p-5'
      }`}
    >
      <ShieldCheck
        className={`${size === 'compact' ? 'h-5 w-5' : 'mb-2 h-6 w-6'} text-[#626e77]`}
        aria-hidden="true"
        strokeWidth={1.5}
      />
      {size === 'default' && (
        <>
          <span className="text-xs font-semibold text-[#172026]">Emplacement logo</span>
          <span className="mt-1 text-[11px] leading-snug text-[#4a555e]">
            À intégrer dès réception du fichier officiel
          </span>
        </>
      )}
    </div>
  );
}

interface IllustrativeFigureProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Affiche une image d’illustration avec légende explicite et repli propre en cas d’erreur.
 */
export function IllustrativeFigure({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
}: IllustrativeFigureProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={className}>
      {!hasError ? (
        <div className={`overflow-hidden border border-[#dce0da] bg-[#eef0ec] ${aspectClass}`}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center border border-dashed border-[#c5cbc3] bg-[#eef0ec] px-6 py-8 text-center ${aspectClass}`}
        >
          <ImageIcon className="mb-2 h-6 w-6 text-[#626e77]" aria-hidden="true" strokeWidth={1.5} />
          <p className="text-sm font-medium text-[#172026]">Image indisponible</p>
        </div>
      )}
      {caption ? (
        <figcaption className="mt-2 text-xs leading-relaxed text-[#626e77]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
