'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Images,
  X,
  ZoomIn,
} from '@/components/ui/icons';
import { galleryPhotos } from './gallery.content';
import './gallery.css';

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = selected !== null;
  const photo = galleryPhotos[selected ?? 0];
  const move = (direction: number) =>
    setSelected((index) =>
      index === null
        ? null
        : (index + direction + galleryPhotos.length) % galleryPhotos.length,
    );

  const slide = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const index = Math.max(
      0,
      Math.min(galleryPhotos.length - 1, active + direction),
    );
    const card = element.children[index] as HTMLElement;
    element.scrollTo({
      left: card.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  };

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(element.children) as HTMLElement[];
        const closest = cards.reduce(
          (best, card, index) =>
            Math.abs(card.offsetLeft - element.scrollLeft) <
            Math.abs(cards[best].offsetLeft - element.scrollLeft)
              ? index
              : best,
          0,
        );
        setActive(closest);
      });
    };
    element.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!isOpen) {
      if (element.open) element.close();
      return;
    }
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <section
      id="galeria"
      className="gallery section"
      aria-labelledby="gallery-title"
    >
      <div className="wrap">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow gallery-label">
              <Images size={21} /> Galeria
            </p>
            <h2 id="gallery-title">
              Detalhes que <em>valorizam você.</em>
            </h2>
          </div>
          <p className="gallery-intro">
            Um pouco dos trabalhos da Janice. Explore os detalhes de cílios e
            sobrancelhas e encontre inspiração para o seu próximo cuidado.
          </p>
        </div>
        <div ref={rail} className="gallery-grid">
          {galleryPhotos.map((item, index) => (
            <figure key={item.image.src} className="gallery-card">
              <button
                type="button"
                className="gallery-photo"
                onClick={() => setSelected(index)}
                aria-label={`Ampliar foto: ${item.title}`}
                aria-haspopup="dialog"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={
                    index === 0
                      ? '(max-width: 767px) 90vw, (max-width: 1264px) 36vw, 440px'
                      : '(max-width: 767px) 90vw, (max-width: 1264px) 29vw, 355px'
                  }
                />
                <span className="gallery-zoom">
                  <ZoomIn size={19} />
                </span>
              </button>
              <figcaption className="gallery-caption">{item.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-navigation tw:items-center tw:justify-between">
          <p role="status" aria-live="polite" aria-atomic="true">
            <span className="tw:sr-only">Foto </span>
            <span className="gallery-position">{active + 1}</span>
            <span className="gallery-total">
              <span aria-hidden="true"> / </span>
              <span className="tw:sr-only"> de </span>
              {galleryPhotos.length}
            </span>
          </p>
          <div className="tw:flex tw:gap-3">
            <button
              type="button"
              className="gallery-viewer-control"
              aria-label="Mostrar foto anterior"
              disabled={active === 0}
              onClick={() => slide(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              className="gallery-viewer-control"
              aria-label="Mostrar próxima foto"
              disabled={active === galleryPhotos.length - 1}
              onClick={() => slide(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="gallery-viewer"
        aria-labelledby="gallery-viewer-title"
        onClose={() => setSelected(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            move(1);
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        <div className="gallery-viewer-panel">
          <div className="gallery-viewer-heading tw:flex tw:items-center tw:justify-between">
            <p id="gallery-viewer-title">{photo.title}</p>
            <button
              type="button"
              className="gallery-viewer-control"
              aria-label="Fechar galeria"
              onClick={() => setSelected(null)}
            >
              <X size={23} />
            </button>
          </div>
          <div className="gallery-viewer-image">
            <Image
              src={photo.image}
              alt={photo.alt}
              fill
              sizes="(max-width: 767px) 100vw, 1000px"
            />
          </div>
          <div className="gallery-viewer-footer tw:flex tw:items-center tw:justify-between">
            <button
              type="button"
              className="gallery-viewer-control"
              aria-label="Foto anterior"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={22} />
            </button>
            <p role="status">
              {(selected ?? 0) + 1} de {galleryPhotos.length}
            </p>
            <button
              type="button"
              className="gallery-viewer-control"
              aria-label="Próxima foto"
              onClick={() => move(1)}
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>
        <button
          type="button"
          className="gallery-viewer-backdrop"
          aria-label="Fechar imagem ampliada"
          tabIndex={-1}
          onClick={() => setSelected(null)}
        />
      </dialog>
    </section>
  );
}
