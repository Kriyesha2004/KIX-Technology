import React from 'react';
import { motion } from 'framer-motion';
import { TECHNOLOGY_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TechnologyCategoryCard } from './TechnologyCategoryCard';
import { ImageGallery } from './ImageGallery';

export function TechnologySection({ onOpenLightbox }) {
  const { banner, categories, productRange } = TECHNOLOGY_DATA;

  return (
    <section id="technology" className="section section--black">
      <div className="container">
        <SectionHeading
          number={TECHNOLOGY_DATA.sectionNumber}
          eyebrow={TECHNOLOGY_DATA.eyebrow}
          title={TECHNOLOGY_DATA.title}
          subtitle={TECHNOLOGY_DATA.subtitle}
        />

        <motion.figure
          className="tech-banner photo-frame photo-frame--dark photo-frame--clickable"
          style={{ margin: '0 0 36px' }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          onClick={() => onOpenLightbox([banner], 0)}
        >
          <div className="tech-banner__media">
            <img
              src={banner.src}
              alt={banner.alt}
              width={2048}
              height={764}
              loading="lazy"
            />
          </div>
          <figcaption className="photo-frame__caption">
            {banner.caption}
          </figcaption>
        </motion.figure>

        <div className="tech-categories-grid">
          {categories.map((cat) => (
            <TechnologyCategoryCard key={cat.title} {...cat} />
          ))}
        </div>

        <hr className="section-divider section-divider--dark" />

        <div id="product-range">
          <div className="subsection-header">
            <div className="subsection-label">{productRange.eyebrow}</div>
            <h3 className="subsection-title" style={{ color: '#FFFFFF' }}>
              {productRange.title}
            </h3>
            <p className="subsection-desc">{productRange.description}</p>
          </div>

          <ImageGallery
            items={productRange.gallery}
            columns={3}
            aspect="3x4"
            dark
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      </div>
    </section>
  );
}
