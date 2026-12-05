'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type ProjectImage = { src: string; alt: string };

export function ProjectImageGallery({ images, projectTitle }: { images: ProjectImage[]; projectTitle: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (images.length > 1 && event.key === 'ArrowRight') setActiveIndex((index) => index === null ? null : (index + 1) % images.length);
      if (images.length > 1 && event.key === 'ArrowLeft') setActiveIndex((index) => index === null ? null : (index - 1 + images.length) % images.length);
      if (event.key === 'Tab') {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>('button');
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen, images.length]);

  return (
    <>
      <div className="grid content-start grid-cols-2 gap-3">
        {images.map((img, index) => (
          <figure key={img.src} className={index === 0 ? 'col-span-2' : ''}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Ampliar imagen: ${img.alt}`}
              className="relative block aspect-video w-full cursor-zoom-in rounded-lg bg-slate-50 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
            </button>
            <figcaption className="mt-1 text-sm text-gray-600">{img.alt}</figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          role="presentation"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}
        >
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={`Imágenes de ${projectTitle}`} className="relative w-full max-w-5xl rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-brand">{projectTitle} · {activeIndex + 1} de {images.length}</p>
              <button ref={closeButtonRef} type="button" onClick={() => setActiveIndex(null)} aria-label="Cerrar visor" className="rounded-lg px-3 py-2 font-semibold text-brand hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-accent">Cerrar</button>
            </div>
            <div className="relative h-[min(68vh,650px)] bg-slate-50">
              <Image src={images[activeIndex].src} alt={images[activeIndex].alt} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" priority />
            </div>
            <div className={`mt-4 flex items-center gap-3 ${images.length > 1 ? 'justify-between' : 'justify-center'}`}>
              {images.length > 1 && <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)} className="rounded-lg px-3 py-2 font-semibold text-brand hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-accent">← Anterior</button>}
              <p className="text-center text-sm text-gray-700">{images[activeIndex].alt}</p>
              {images.length > 1 && <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % images.length)} className="rounded-lg px-3 py-2 font-semibold text-brand hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-accent">Siguiente →</button>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
