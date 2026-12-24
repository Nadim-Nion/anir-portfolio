import {
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { certificates } from "../data/profile";
export function Preview({
  index,
  close,
}: {
  index: number;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, set] = useState(1),
    [page, go] = useState(index);
  const cv = index < 0;
  const [file, title] = cv
    ? ["Anir-Chanda", "Anir Chanda · CV"]
    : certificates[page];
  function move(step: number) {
    go((page + step + certificates.length) % certificates.length);
    set(1);
  }
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (!cv && ["ArrowLeft", "ArrowRight"].includes(e.key))
          move(e.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4">
          <strong>{title}</strong>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <div key={file} className="overflow-auto flex-1 bg-black/10">
          {cv ? (
            <iframe
              src={`${import.meta.env.BASE_URL}Anir-Chanda.pdf#toolbar=0`}
              title={title}
              className="h-full w-full border-0"
            />
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${file}.webp`}
              alt={title}
              className="mx-auto object-contain max-w-none"
              style={{
                width: `${zoom * 100}%`,
                height: `${zoom * 100}%`,
              }}
            />
          )}
        </div>
        <div className="flex items-center justify-center gap-2 py-3">
          {!cv && (
            <>
              <button
                aria-label="Previous"
                className="icon"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </button>
              {page + 1}/{certificates.length}
              <button
                aria-label="Next"
                className="icon"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <button
            aria-label="Zoom out"
            className="icon"
            disabled={zoom <= 1}
            onClick={() => set(zoom - 0.5)}
          >
            <Minus />
          </button>
          <button
            aria-label="Zoom in"
            className="icon"
            disabled={zoom >= 4}
            onClick={() => set(zoom + 0.5)}
          >
            <Plus />
          </button>
          <a
            download
            className="btn"
            aria-label="Download"
            href={`${import.meta.env.BASE_URL}${file}${cv ? ".pdf" : ".webp"}`}
          >
            <Download />
            {cv ? "PDF" : ""}
          </a>
        </div>
      </div>
    </dialog>
  );
}
