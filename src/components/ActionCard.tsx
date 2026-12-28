import { ArrowRight } from 'lucide-react';
import type { HumanitarianAction } from '../types/content';
import { AuthorizedPhotoFrame } from './MediaPlaceholder';

interface ActionCardProps {
  action: HumanitarianAction;
  onNavigate: (path: string) => void;
}

export function ActionCard({ action, onNavigate }: ActionCardProps) {
  const firstAuthorizedPhoto = action.photos.find((photo) => photo.authorized) ?? null;
  const isTemplate = action.status === 'modele_exemple';
  const targetPath = isTemplate
    ? `/actions/${action.slug}?apercu=modele`
    : `/actions/${action.slug}`;

  const metadataParts = [action.category, action.location, action.dateLabel].filter(
    (part): part is string => Boolean(part && part.trim().length > 0),
  );

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(targetPath);
  };

  return (
    <article className="group flex h-full flex-col border border-[#dce0da] bg-white transition-colors hover:border-[#bfc6be]">
      <AuthorizedPhotoFrame
        photo={firstAuthorizedPhoto}
        aspectClass="aspect-[4/3]"
        placeholderLabel={isTemplate ? 'Emplacement photo (exemple)' : 'Emplacement photo autorisée'}
        placeholderHint={
          isTemplate
            ? 'Image réelle et autorisée à insérer dans cette fiche.'
            : 'À compléter avec une photographie autorisée.'
        }
        className="border-x-0 border-t-0"
      />

      <div className="flex flex-1 flex-col p-6">
        {isTemplate && (
          <p className="mb-2 text-xs font-semibold text-[#6e4502]">
            Modèle de démonstration — non réel
          </p>
        )}

        {metadataParts.length > 0 && (
          <p className="text-xs text-[#4a555e]">
            {metadataParts.map((part, index) => (
              <span key={`${part}-${index}`}>
                {index > 0 && (
                  <span className="mx-1.5 text-[#9aa3ab]" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{part}</span>
              </span>
            ))}
          </p>
        )}

        <h3 className="font-display mt-2.5 text-xl font-medium leading-snug text-[#172026]">
          <a
            href={targetPath}
            onClick={handleClick}
            className="hover:text-[#1b4332] focus-visible:underline"
          >
            {action.title}
          </a>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4a555e]">{action.summary}</p>

        <div className="mt-6 pt-4 border-t border-[#eef0ec]">
          <a
            href={targetPath}
            onClick={handleClick}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4332] transition-colors hover:text-[#143326]"
          >
            <span>{isTemplate ? 'Voir le gabarit détaillé' : 'Consulter la fiche'}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
