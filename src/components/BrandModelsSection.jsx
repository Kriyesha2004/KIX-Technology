import React from 'react';
import { motion } from 'framer-motion';
import { PEOPLE_DATA } from '../data/portfolioData';

export function BrandModelsSection() {
  return (
    <div id="brand-models">
      <div className="subsection-header">
        <div className="subsection-label">{PEOPLE_DATA.modelsEyebrow}</div>
        <h3 className="subsection-title">{PEOPLE_DATA.modelsTitle}</h3>
        <div className="people-intro" style={{ marginTop: '14px', marginBottom: 0 }}>
          {PEOPLE_DATA.modelsIntro.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
      </div>

      <div className="leadership-grid">
        {PEOPLE_DATA.models.map((model, idx) => (
          <motion.article
            key={model.name}
            className="person-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <div className="person-card__media">
              <img
                src={model.image}
                alt={model.alt}
                loading="lazy"
              />
            </div>
            <div className="person-card__body">
              <h4 className="person-card__name">{model.name}</h4>
              <p className="person-card__role">{model.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
