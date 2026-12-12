import React from 'react';
import { motion } from 'framer-motion';
import { PEOPLE_DATA } from '../data/portfolioData';

export function TeamGrid() {
  return (
    <div id="team">
      <div className="subsection-header">
        <div className="subsection-label">{PEOPLE_DATA.teamLabel}</div>
        <h3 className="subsection-title">{PEOPLE_DATA.teamTitle}</h3>
      </div>

      <div className="team-grid">
        {PEOPLE_DATA.team.map((member, idx) => (
          <motion.article
            key={member.name}
            className="person-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
          >
            <div className="person-card__media">
              <img
                src={member.image}
                alt={member.alt}
                width={900}
                height={1125}
                loading="lazy"
              />
            </div>
            <div className="person-card__body">
              <h4 className="person-card__name">{member.name}</h4>
              <p className="person-card__role">{member.role}</p>
              {member.note && (
                <p className="person-card__note">{member.note}</p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
