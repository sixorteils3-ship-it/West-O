import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ActionPhoto } from '../types/content';

interface PhotoLightboxProps {
  photos: ActionPhoto[];
  currentIndex: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxProps) {
  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % photos.length);
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, hasMultiple, onClose, onSelectIndex, photos.length]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption || photo.alt}
      className="fixed inset-0 z-50 flex flex-col bg-[#11161a]/95 p-4 text-white sm:p-6"
    >
      <div className="flex items-center justify-between gap-4 pb-4">
        <p className="text-sm tabular-nums text-white/80">
          Photo {currentIndex + 1} sur {photos.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la visionneuse"
          className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex - 1 + photos.length) % photos.length)}
            aria-label="Photo précédente"
            className="absolute left-0 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/25 bg-[#11161a]/70 text-white transition-colors hover:bg-white/15 sm:left-4"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onSelectIndex((currentIndex + 1) % photos.length)}
            aria-label="Photo suivante"
            className="absolute right-0 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/25 bg-[#11161a]/70 text-white transition-colors hover:bg-white/15 sm:right-4"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {(photo.caption || photo.credit) && (
        <div className="mx-auto max-w-3xl pt-4 text-center text-sm text-white/85">
          {photo.caption && <p>{photo.caption}</p>}
          {photo.credit && <p className="mt-1 text-xs text-white/65">Crédit : {photo.credit}</p>}
        </div>
      )}
    </div>
  );
}
