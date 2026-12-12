import React from 'react';
import { motion } from 'framer-motion';
import { PEOPLE_DATA } from '../data/portfolioData';

export function LeadershipSection() {
  return (
    <div id="leadership">
      <div className="people-intro">
        {PEOPLE_DATA.intro.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>

      <div className="leadership-grid">
        {PEOPLE_DATA.founders.map((person, idx) => (
          <motion.article
            key={person.name}
            className="person-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <div className="person-card__media">
              <img
                src={person.image}
                alt={person.alt}
                width={900}
                height={1125}
                loading="lazy"
              />
            </div>
            <div className="person-card__body">
              <h3 className="person-card__name">{person.name}</h3>
              <p className="person-card__role">{person.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
