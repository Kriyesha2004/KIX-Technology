import React from 'react';
import { motion } from 'framer-motion';
import { Home, ShoppingBag, Sparkles, Watch } from 'lucide-react';
import { LIFESTYLE_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP = {
  Sparkles,
  Watch,
  Home,
  ShoppingBag,
};

export function LifestyleSection() {
  return (
    <section id="lifestyle" className="section section--cream">
      <div className="container">
        <div className="lifestyle-layout">
          <div>
            <SectionHeading
              number={LIFESTYLE_DATA.sectionNumber}
              eyebrow={LIFESTYLE_DATA.eyebrow}
              title={LIFESTYLE_DATA.title}
              subtitle={LIFESTYLE_DATA.description}
            />
          </div>

          <div className="lifestyle-cards-grid">
            {LIFESTYLE_DATA.categories.map((item, idx) => {
              const IconComponent = ICON_MAP[item.icon] || Sparkles;
              return (
                <motion.article
                  key={item.num}
                  className="lifestyle-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <div className="lifestyle-card__top">
                    <span className="lifestyle-card__num">{item.num}</span>
                    <span className="lifestyle-card__icon" aria-hidden="true">
                      <IconComponent size={19} />
                    </span>
                  </div>
                  <div>
                    <h3 className="lifestyle-card__title">{item.title}</h3>
                    <p className="lifestyle-card__desc">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
