import { useEffect, useState } from 'react';
import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PHOTOGRAPHS, PROFILE } from '../data/profileData';
import { getAdjacentPhotoIndex, type PhotoItem } from '../utils/portfolioLogic';

function CompactPhotoThumb({
  photo,
  onOpen,
}: {
  photo: PhotoItem;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open photograph: ${photo.title}`}
      className="group relative block w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-left transition-colors duration-200 hover:border-zinc-400 dark:hover:border-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
    >
      {failed ? (
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 p-4 text-center text-zinc-500 dark:text-zinc-400">
          <Camera className="h-5 w-5 opacity-60" aria-hidden="true" />
          <p className="text-xs font-bold">{photo.title}</p>
        </div>
      ) : (
        <img
          src={photo.src}
          alt={`${photo.title} — ${photo.location}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="aspect-[16/10] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 pt-10 pb-3 text-white opacity-95 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
        <p className="truncate text-sm font-bold">{photo.title}</p>
        <p className="truncate text-xs text-zinc-200/90">{photo.location}</p>
      </div>
    </button>
  );
}

export function PhotographySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto =
    lightboxIndex !== null && PHOTOGRAPHS[lightboxIndex]
      ? PHOTOGRAPHS[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getAdjacentPhotoIndex(prev, PHOTOGRAPHS.length, 'next')
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getAdjacentPhotoIndex(prev, PHOTOGRAPHS.length, 'prev')
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section
      id="photography"
      className="scroll-mt-20 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              Photography
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Six observational frames from nature, temple architecture, and city horizons. Select any thumbnail to view the full image.
            </p>
          </div>

          <a
            href={PROFILE.photographyRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 self-start rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0B0B0D] px-4 py-2 text-xs font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0 hover:bg-zinc-100 dark:hover:bg-zinc-900 sm:self-auto"
          >
            <span>Photo Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Compact, Balanced 3x2 Thumbnail Grid (Exactly Six Photographs) */}
        <div
          data-testid="photo-grid"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PHOTOGRAPHS.map((photo, index) => (
            <CompactPhotoThumb
              key={photo.id}
              photo={photo}
              onOpen={() => setLightboxIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Responsive Click-to-Enlarge Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          data-testid="photo-lightbox"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 text-white backdrop-blur-sm transition-opacity duration-200 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-xs text-zinc-300 tabular-nums">
              {lightboxIndex + 1} / {PHOTOGRAPHS.length} · {activePhoto.location}
            </p>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photograph lightbox"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative my-4 flex min-h-0 flex-1 items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? null : getAdjacentPhotoIndex(prev, PHOTOGRAPHS.length, 'prev')
                )
              }
              aria-label="Previous photograph"
              className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:bg-black/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={activePhoto.src}
              alt={`${activePhoto.title} — ${activePhoto.location}`}
              referrerPolicy="no-referrer"
              className="max-h-[74vh] max-w-[calc(100%-3rem)] rounded-lg object-contain shadow-2xl sm:max-w-[82vw]"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? null : getAdjacentPhotoIndex(prev, PHOTOGRAPHS.length, 'next')
                )
              }
              aria-label="Next photograph"
              className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:bg-black/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mx-auto max-w-2xl text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="lightbox-title" className="text-lg font-bold text-white">
              {activePhoto.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-300">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
