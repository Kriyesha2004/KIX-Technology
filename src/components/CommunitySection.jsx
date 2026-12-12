import React from 'react';
import { COMMUNITY_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ImageGallery } from './ImageGallery';

export function CommunitySection({ onOpenLightbox }) {
  const { sports, cricket, education } = COMMUNITY_DATA;

  return (
    <section id="community" className="section section--cream">
      <div className="container">
        <SectionHeading
          number={COMMUNITY_DATA.sectionNumber}
          eyebrow={COMMUNITY_DATA.eyebrow}
          title={COMMUNITY_DATA.title}
        />

        {/* A. Sports Sponsorship */}
        <div id="sports-sponsorship" className="community-block">
          <div className="subsection-header">
            <div className="subsection-label">{sports.eyebrow}</div>
            <h3 className="subsection-title">{sports.title}</h3>
          </div>
          <div className="community-copy">
            {sports.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
          <ImageGallery
            items={sports.photos}
            columns={3}
            aspect="3x4"
            onOpenLightbox={onOpenLightbox}
          />
        </div>

        <hr className="section-divider" />

        {/* B. Local Cricket */}
        <div id="local-cricket" className="community-block">
          <div className="subsection-header">
            <div className="subsection-label">{cricket.eyebrow}</div>
            <h3 className="subsection-title">{cricket.title}</h3>
          </div>
          <div className="community-copy">
            {cricket.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
          <ImageGallery
            items={cricket.photos}
            columns={4}
            aspect="3x4"
            onOpenLightbox={onOpenLightbox}
          />
        </div>

        <hr className="section-divider" />

        {/* C. Education */}
        <div id="education" className="community-block">
          <div className="subsection-header">
            <div className="subsection-label">{education.eyebrow}</div>
            <h3 className="subsection-title">{education.title}</h3>
          </div>
          <div className="community-copy">
            {education.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
          <ImageGallery
            items={education.photos}
            columns={4}
            aspect="4x3"
            onOpenLightbox={onOpenLightbox}
          />
          <p className="community-credit">{education.credit}</p>
        </div>
      </div>
    </section>
  );
}
