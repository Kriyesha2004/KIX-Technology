import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Lightbox({ items, currentIndex, onClose, onPrev, onNext }) {
  const isOpen = Boolean(items && items.length > 0 && currentIndex !== null);
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.caption || currentItem.alt || 'Image viewer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <div
            className="lightbox__topbar"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="lightbox__counter">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              className="lightbox__close"
              onClick={onClose}
              aria-label="Close image viewer"
            >
              <X size={20} />
            </button>
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <div
            className="lightbox__stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentItem.src}
              alt={currentItem.alt || currentItem.caption || ''}
              className="lightbox__img"
            />
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          )}

          {(currentItem.caption || currentItem.alt) && (
            <div
              className="lightbox__caption"
              onClick={(e) => e.stopPropagation()}
            >
              {currentItem.caption || currentItem.alt}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
