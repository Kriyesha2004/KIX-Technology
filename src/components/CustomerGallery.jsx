import React from 'react';
import { Maximize2 } from 'lucide-react';
import { CUSTOMERS_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function CustomerPhotoGrid({ id, eyebrow, title, description, photos, onOpenLightbox }) {
  return (
    <div id={id}>
      <div className="subsection-header">
        <div className="subsection-label">{eyebrow}</div>
        <h3 className="subsection-title">{title}</h3>
        <p className="subsection-desc">{description}</p>
      </div>

      <div className="customer-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className="customer-tile"
            aria-label={`View ${photo.alt}`}
            onClick={() => onOpenLightbox(photos, index)}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
            />
            <span className="customer-tile__overlay" aria-hidden="true">
              <Maximize2 size={16} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CustomerGallery({ onOpenLightbox }) {
  return (
    <section id="customers" className="section section--cream">
      <div className="container">
        <SectionHeading
          number={CUSTOMERS_DATA.sectionNumber}
          eyebrow="OUR CUSTOMERS"
          title="Happy Customers"
          subtitle="Real customers from our early days at I Cafe through to our modern KIX showroom in Minuwangoda."
        />

        <CustomerPhotoGrid
          id="customers-icafe"
          {...CUSTOMERS_DATA.icafe}
          onOpenLightbox={onOpenLightbox}
        />

        <hr className="section-divider" />

        <CustomerPhotoGrid
          id="customers-kix"
          {...CUSTOMERS_DATA.kix}
          onOpenLightbox={onOpenLightbox}
        />
      </div>
    </section>
  );
}
