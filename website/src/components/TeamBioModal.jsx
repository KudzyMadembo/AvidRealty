import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function TeamBioModal({ bio, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  if (!bio) return null;

  const position = bio.imagePosition ?? '50% 20%';
  const scale = bio.imageScale ?? 1;
  const { linkedin, cnbc, afterParagraph = bio.paragraphs.length - 1 } = bio.links ?? {};

  const linkBlock = linkedin && cnbc ? (
    <p>
      Find more about Craig on{' '}
      <a
        href={linkedin.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-gold-600 underline decoration-gold-400/50 underline-offset-2 hover:text-gold-500"
      >
        {linkedin.label}
      </a>
      {' '}and{' '}
      <a
        href={cnbc.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-gold-600 underline decoration-gold-400/50 underline-offset-2 hover:text-gold-500"
      >
        {cnbc.label}
      </a>
      .
    </p>
  ) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-bio-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
        aria-label="Close bio"
        onClick={onClose}
      />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-navy-900/10 bg-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-navy-800/50 transition-colors hover:bg-cream-100 hover:text-navy-900"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center border-b border-navy-900/5 px-8 pb-6 pt-8 sm:flex-row sm:items-start sm:gap-6">
          <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-cream-100 shadow-lg">
            <img
              src={bio.image}
              alt={bio.name}
              className="h-full w-full object-cover bg-cream-50"
              style={{
                objectPosition: position,
                transform: scale !== 1 ? `scale(${scale})` : undefined,
                transformOrigin: position,
              }}
            />
          </div>
          <div className="mt-4 text-center sm:mt-0 sm:text-left">
            <h2 id="team-bio-title" className="font-serif text-2xl text-navy-900">{bio.name}</h2>
            {bio.credentials && (
              <p className="mt-1 text-sm font-medium text-gold-500">{bio.credentials}</p>
            )}
            <p className={`text-sm text-navy-800/60 ${bio.credentials ? '' : 'mt-1'}`}>{bio.title}</p>
          </div>
        </div>

        <div className="space-y-5 px-8 py-6 text-sm leading-relaxed text-navy-800/75">
          {bio.paragraphs.map((paragraph, index) => (
            <div key={paragraph.slice(0, 48)}>
              <p>{paragraph}</p>
              {linkBlock && index === afterParagraph && linkBlock}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
