interface ToCompleteNoteProps {
  label?: string;
  detail?: string;
}

/**
 * Signalement discret et explicite des informations manquantes (sans couleur seule).
 */
export function ToCompleteNote({
  label = 'À compléter',
  detail,
}: ToCompleteNoteProps) {
  return (
    <span className="inline text-sm text-[#6e4502]">
      <span className="font-medium">[{label}]</span>
      {detail ? <span className="text-[#4a555e]"> — {detail}</span> : null}
    </span>
  );
}

interface NoticeBannerProps {
  title: string;
  description: string;
}

export function NoticeBanner({ title, description }: NoticeBannerProps) {
  return (
    <div
      role="note"
      className="border border-[#e6d5b2] bg-[#faf4e6] px-5 py-4 text-sm text-[#6e4502]"
    >
      <p className="font-semibold">{title}</p>
      <p className="mt-1 leading-relaxed text-[#4a555e]">{description}</p>
    </div>
  );
}
