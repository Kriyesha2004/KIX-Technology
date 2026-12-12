import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeading({
  number,
  eyebrow,
  title,
  subtitle,
  centered = false,
}) {
  return (
    <motion.div
      className={`section-heading${centered ? ' section-heading--center' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-heading__eyebrow-row">
        {number && <span className="section-heading__num">{number}</span>}
        <span className="section-heading__rule" aria-hidden="true" />
        <span className="section-heading__eyebrow">{eyebrow}</span>
      </div>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </motion.div>
  );
}
