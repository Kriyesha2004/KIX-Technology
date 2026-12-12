import React from 'react';
import { motion } from 'framer-motion';
import { VISION_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function VisionSection() {
  return (
    <section id="vision" className="section section--white">
      <div className="container">
        <div className="vision-split">
          <div className="vision-sticky">
            <SectionHeading
              eyebrow={VISION_DATA.eyebrow}
              title={VISION_DATA.title}
              subtitle={VISION_DATA.description}
            />
          </div>

          <div className="vision-pillars-grid">
            {VISION_DATA.pillars.map((pillar, idx) => (
              <motion.article
                key={pillar.num}
                className="vision-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div className="vision-card__num">{pillar.num}</div>
                <h3 className="vision-card__title">{pillar.title}</h3>
                <p className="vision-card__desc">{pillar.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
