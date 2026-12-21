import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { base, photos } from "../data/photo";

export function ProfessionalHighlights() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  function move(step: number) {
    setIndex((i) =>
      i === null ? null : (i + step + photos.length) % photos.length,
    );
  }

  return (
    <section
      id="professional-highlights"
      className="wrap blockSection"
      aria-labelledby="work-title"
    >
      <h2 id="work-title">
        Professional Highlights<span>.</span>
      </h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <article
            key={photo.file}
            className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)]"
          >
            <button
              type="button"
              className="group relative block w-full overflow-hidden"
              aria-label={`Enlarge ${photo.title}`}
              aria-haspopup="dialog"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <img
                src={base + photo.file}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-top motion-safe:transition-transform motion-safe:group-hover:scale-105"
              />
              <Expand className="absolute bottom-3 right-3 rounded-md bg-black/65 text-white ring-4 ring-black/65" />
            </button>
            <div className="p-5">
              <small>{photo.label}</small>
              <h3 className="mt-2">{photo.title}</h3>
              <p>{photo.text}</p>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Professional photos"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        {current && (
          <div className="flex h-full flex-col p-4">
            <div className="flex items-center justify-between gap-3 pb-3">
              <strong aria-live="polite">{current.title}</strong>
              <button
                className="icon"
                aria-label="Close"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <img
              className="min-h-0 w-full flex-1 object-contain"
              src={base + current.file}
              alt={current.alt}
            />
            <div className="flex items-center justify-center gap-4 pt-3">
              <button
                className="icon"
                aria-label="Previous photo"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </button>
              {Number(index) + 1} / {photos.length}
              <button
                className="icon"
                aria-label="Next photo"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
