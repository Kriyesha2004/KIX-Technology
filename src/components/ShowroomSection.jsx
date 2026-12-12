import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, LayoutGrid, Lightbulb, Receipt } from 'lucide-react';
import { JOURNEY_DATA } from '../data/portfolioData';

const ICON_MAP = {
  Lightbulb,
  LayoutGrid,
  Laptop,
  Receipt,
};

export function ShowroomSection({ onOpenLightbox }) {
  const { showroom } = JOURNEY_DATA;

  return (
    <section id="showroom" className="section section--white">
      <div className="container">
        <div className="showroom-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="subsection-label">{showroom.eyebrow}</div>
            <h2 className="section-heading__title">{showroom.title}</h2>
            <p className="subsection-desc">{showroom.description}</p>

            <div className="showroom-features">
              {showroom.features.map((feat) => {
                const IconComponent = ICON_MAP[feat.icon] || Lightbulb;
                return (
                  <article key={feat.title} className="feature-mini-card">
                    <div className="feature-mini-card__icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </div>
                    <h3 className="feature-mini-card__title">{feat.title}</h3>
                    <p className="feature-mini-card__desc">{feat.description}</p>
                  </article>
                );
              })}
            </div>
          </motion.div>

          <motion.figure
            className="photo-frame photo-frame--clickable"
            style={{ margin: 0 }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onClick={() =>
              onOpenLightbox(
                [
                  {
                    src: showroom.image,
                    alt: showroom.imageAlt,
                    caption: showroom.imageCaption,
                  },
                ],
                0
              )
            }
          >
            <div className="photo-frame__media photo-frame__media--3x4">
              <img
                src={showroom.image}
                alt={showroom.imageAlt}
                width={1512}
                height={2016}
                loading="lazy"
              />
            </div>
            <figcaption className="photo-frame__caption">
              {showroom.imageCaption}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
