import { useEffect, useRef } from "react";

export default function Lightbox({ photos, index, onClose, onNav }) {
  const open = index >= 0;
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const opened = useRef(false);

  /* Open/close lifecycle — capture focus + lock scroll only on transitions */
  useEffect(() => {
    if (open && !opened.current) {
      opened.current = true;
      lastFocus.current = document.activeElement;
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    }
    if (!open && opened.current) {
      opened.current = false;
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    }
  }, [open]);

  /* Keyboard navigation while open */
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav((index - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onNav((index + 1) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, onClose, onNav, photos.length]);

  if (!open) return null;
  const photo = photos[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[90] grid place-items-center bg-ink/95 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className="max-h-[82vh] max-w-[90vw] rounded-md shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
      />
      <button
        ref={closeRef}
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-lg text-cream transition-colors hover:bg-white/25"
      >
        ✕
      </button>
      <button
        onClick={() => onNav((index - 1 + photos.length) % photos.length)}
        aria-label="Previous image"
        className="absolute left-4 top-1/2 grid h-13 w-13 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-cream transition-colors hover:bg-white/25"
      >
        ‹
      </button>
      <button
        onClick={() => onNav((index + 1) % photos.length)}
        aria-label="Next image"
        className="absolute right-4 top-1/2 grid h-13 w-13 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-cream transition-colors hover:bg-white/25"
      >
        ›
      </button>
    </div>
  );
}
