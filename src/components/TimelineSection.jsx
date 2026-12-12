import React from 'react';
import { motion } from 'framer-motion';
import { JOURNEY_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function TimelineSection({ onOpenLightbox }) {
  return (
    <section id="journey" className="section section--cream">
      <div className="container">
        <SectionHeading
          number={JOURNEY_DATA.sectionNumber}
          eyebrow={JOURNEY_DATA.eyebrow}
          title={JOURNEY_DATA.title}
          subtitle={JOURNEY_DATA.subTitle}
        />

        <div className="timeline">
          {JOURNEY_DATA.milestones.map((item, idx) => (
            <motion.article
              key={item.step}
              className="timeline-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div className="timeline-card__step">{item.step}</div>
              <h3 className="timeline-card__title">{item.title}</h3>
              <p className="timeline-card__desc">{item.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="comparison-grid">
          {JOURNEY_DATA.comparison.map((item, idx) => (
            <motion.figure
              key={item.tag}
              className="photo-frame photo-frame--clickable"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              onClick={() =>
                onOpenLightbox(
                  JOURNEY_DATA.comparison.map((c) => ({
                    src: c.image,
                    alt: c.alt,
                    caption: c.caption,
                  })),
                  idx
                )
              }
            >
              <div className="photo-frame__media photo-frame__media--4x3">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                />
                <span
                  className={`photo-frame__tag${
                    item.tag === 'NOW' ? ' photo-frame__tag--red' : ''
                  }`}
                >
                  {item.tag}
                </span>
              </div>
              <figcaption className="photo-frame__caption">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
