import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function TestimonialsSection({ onOpenLightbox }) {
  const lightboxItems = TESTIMONIALS_DATA.items.map((item) => ({
    src: item.image,
    alt: item.alt,
    caption: `${item.name} — Customer Testimonial`,
  }));

  return (
    <section id="testimonials" className="section section--white">
      <div className="container">
        <SectionHeading
          number={TESTIMONIALS_DATA.sectionNumber}
          eyebrow={TESTIMONIALS_DATA.eyebrow}
          title={TESTIMONIALS_DATA.title}
          subtitle={TESTIMONIALS_DATA.subtitle}
        />

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.items.map((item, idx) => (
            <motion.article
              key={item.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <button
                type="button"
                className="testimonial-card__btn"
                aria-label={`View full testimonial from ${item.name}`}
                onClick={() => onOpenLightbox(lightboxItems, idx)}
              >
                <div className="testimonial-card__media">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1080}
                    height={1350}
                    loading="lazy"
                  />
                </div>
                <div className="testimonial-card__footer">
                  <div>
                    <div className="testimonial-card__name">{item.name}</div>
                    <div className="testimonial-card__role">{item.role}</div>
                  </div>
                  <Maximize2 size={16} color="#777777" aria-hidden="true" />
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
