import React from 'react';
import { PEOPLE_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { LeadershipSection } from './LeadershipSection';
import { TeamGrid } from './TeamGrid';
import { BrandModelsSection } from './BrandModelsSection';

export function PeopleSection() {
  return (
    <section id="people" className="section section--white">
      <div className="container">
        <SectionHeading
          number={PEOPLE_DATA.sectionNumber}
          eyebrow={PEOPLE_DATA.eyebrow}
          title={PEOPLE_DATA.title}
        />

        <LeadershipSection />
        <hr className="section-divider" />
        <TeamGrid />
        <hr className="section-divider" />
        <BrandModelsSection />
      </div>
    </section>
  );
}
