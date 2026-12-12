import React from 'react';
import { motion } from 'framer-motion';
import { PARTNERSHIPS_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ImageGallery } from './ImageGallery';

export function PartnershipSection({ onOpenLightbox }) {
  const { laptopRange, workingTogether } = PARTNERSHIPS_DATA;

  const laptopGalleryItems = laptopRange.items.map((item) => ({
    src: item.image,
    alt: item.alt,
    caption: item.title,
  }));

  return (
    <section id="partnerships" className="section section--cream">
      <div className="container">
        <SectionHeading
          number={PARTNERSHIPS_DATA.sectionNumber}
          eyebrow={PARTNERSHIPS_DATA.eyebrow}
          title={PARTNERSHIPS_DATA.title}
        />

        {/* Subsection A: Business Relationship */}
        <div className="partnership-intro-grid">
          <motion.div
            className="partnership-brand-box"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div
              className="partnership-brand-box__logo photo-frame--clickable"
              onClick={() =>
                onOpenLightbox([PARTNERSHIPS_DATA.logoImage], 0)
              }
            >
              <img
                src={PARTNERSHIPS_DATA.logoImage.src}
                alt={PARTNERSHIPS_DATA.logoImage.alt}
                width={1170}
                height={637}
                loading="lazy"
              />
            </div>

            <div className="partnership-brand-box__copy">
              {PARTNERSHIPS_DATA.description.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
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
              onOpenLightbox([PARTNERSHIPS_DATA.showroomImage], 0)
            }
          >
            <div className="photo-frame__media photo-frame__media--3x4">
              <img
                src={PARTNERSHIPS_DATA.showroomImage.src}
                alt={PARTNERSHIPS_DATA.showroomImage.alt}
                width={1512}
                height={2016}
                loading="lazy"
              />
            </div>
            <figcaption className="photo-frame__caption">
              {PARTNERSHIPS_DATA.showroomImage.caption}
            </figcaption>
          </motion.figure>
        </div>

        <hr className="section-divider" />

        {/* Subsection B: Laptop Range */}
        <div id="laptop-range">
          <div className="subsection-header">
            <div className="subsection-label">{laptopRange.eyebrow}</div>
            <h3 className="subsection-title">{laptopRange.title}</h3>
            <p className="subsection-desc">{laptopRange.description}</p>
          </div>

          <ImageGallery
            items={laptopGalleryItems}
            columns={2}
            aspect="4x3"
            onOpenLightbox={onOpenLightbox}
          />
        </div>

        <hr className="section-divider" />

        {/* Subsection C: Working Together */}
        <div id="working-together">
          <div className="subsection-header">
            <div className="subsection-label">{workingTogether.eyebrow}</div>
            <h3 className="subsection-title">{workingTogether.title}</h3>
            <p className="subsection-desc">{workingTogether.leadDescription}</p>
          </div>

          <motion.figure
            className="photo-frame photo-frame--clickable"
            style={{ margin: '0 0 28px' }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            onClick={() =>
              onOpenLightbox([workingTogether.leadImage], 0)
            }
          >
            <div className="photo-frame__media photo-frame__media--16x9">
              <img
                src={workingTogether.leadImage.src}
                alt={workingTogether.leadImage.alt}
                width={1702}
                height={924}
                loading="lazy"
              />
            </div>
            <figcaption className="photo-frame__caption">
              {workingTogether.leadImage.caption}
            </figcaption>
          </motion.figure>

          <p className="subsection-desc" style={{ marginBottom: '24px' }}>
            {workingTogether.subDescription}
          </p>

          <ImageGallery
            items={workingTogether.gallery}
            columns={3}
            aspect="3x4"
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      </div>
    </section>
  );
}
