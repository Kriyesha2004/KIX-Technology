import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ValueCard } from './ValueCard';

export function AboutSection() {
  return (
    <section id="about" className="section section--cream">
      <div className="container">
        <SectionHeading
          eyebrow={ABOUT_DATA.eyebrow}
          title={ABOUT_DATA.title}
        />

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="about-copy">
              {ABOUT_DATA.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="values-grid">
              {ABOUT_DATA.values.map((val) => (
                <ValueCard key={val.title} {...val} />
              ))}
            </div>
          </motion.div>

          <motion.aside
            id="portfolio-contents"
            className="contents-panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            aria-label="Portfolio Contents"
          >
            <div className="contents-panel__header">
              <span className="contents-panel__title">
                {ABOUT_DATA.contentsTitle}
              </span>
              <span className="contents-panel__pages">23-Page Portfolio</span>
            </div>
            <ol className="contents-list">
              {ABOUT_DATA.contents.map((item) => (
                <li key={item.num} className="contents-list__item">
                  <a href={item.href} className="contents-list__link">
                    <span className="contents-list__num">{item.num}</span>
                    <span className="contents-list__name">{item.title}</span>
                    <span className="contents-list__page">p.{item.page}</span>
                  </a>
                </li>
              ))}
            </ol>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
