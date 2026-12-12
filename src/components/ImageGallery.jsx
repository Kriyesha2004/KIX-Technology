import React from 'react';
import { motion } from 'framer-motion';

export function ImageGallery({
  items,
  columns = 3,
  aspect = '4x3',
  dark = false,
  onOpenLightbox,
}) {
  const gridClass =
    columns === 4
      ? 'editorial-gallery-4'
      : columns === 2
      ? 'comparison-grid'
      : 'editorial-gallery-3';

  const mediaClass = `photo-frame__media photo-frame__media--${aspect}`;

  return (
    <div className={gridClass}>
      {items.map((item, idx) => (
        <motion.figure
          key={item.src}
          className={`photo-frame${dark ? ' photo-frame--dark' : ''}${
            onOpenLightbox ? ' photo-frame--clickable' : ''
          }`}
          style={{ margin: 0 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: idx * 0.05 }}
          onClick={() => onOpenLightbox && onOpenLightbox(items, idx)}
        >
          <div className={mediaClass}>
            <img
              src={item.src}
              alt={item.alt || item.caption || ''}
              loading="lazy"
            />
          </div>
          {item.caption && (
            <figcaption className="photo-frame__caption">
              {item.caption}
            </figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  );
}
