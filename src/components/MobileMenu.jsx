import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';

export function MobileMenu({ isOpen, items, activeNavId, onClose }) {
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      setExpandedId(null);
      return undefined;
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="mobile-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expandedId === item.id;
              const isActive = activeNavId === item.id;

              if (!hasChildren) {
                return (
                  <div key={item.id} className="mobile-menu__group">
                    <a
                      href={item.href}
                      className={`mobile-menu__row${
                        isActive ? ' mobile-menu__row--active' : ''
                      }`}
                      onClick={onClose}
                    >
                      <span>{item.label}</span>
                    </a>
                  </div>
                );
              }

              return (
                <div key={item.id} className="mobile-menu__group">
                  <button
                    type="button"
                    className={`mobile-menu__row${
                      isActive ? ' mobile-menu__row--active' : ''
                    }`}
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId(isExpanded ? null : item.id)
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms ease',
                      }}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <div className="mobile-menu__sublist">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          className="mobile-menu__sublink"
                          onClick={onClose}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mobile-menu__cta">
              <a
                href="#contact"
                className="btn btn--primary"
                onClick={onClose}
              >
                Contact Us
              </a>
              <a
                href={SITE_META.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-light"
                onClick={onClose}
              >
                <span>Visit {SITE_META.websiteDisplay}</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
