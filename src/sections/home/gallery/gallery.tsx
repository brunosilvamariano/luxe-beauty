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
  const dialog = useRef<HTMLDialogElement>(null);
  const isOpen = selected !== null;
  const photo = galleryPhotos[selected ?? 0];
  const move = (direction: number) =>
    setSelected((index) =>
      index === null
        ? null
        : (index + direction + galleryPhotos.length) % galleryPhotos.length,
    );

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
        <div className="gallery-grid">
          {galleryPhotos.map((item, index) => (
            <button
              key={item.image.src}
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
                sizes="(max-width: 767px) 50vw, (max-width: 1264px) 33vw, 390px"
              />
              <span className="gallery-caption">
                <span>{item.title}</span>
                <ZoomIn size={19} />
              </span>
            </button>
          ))}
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
