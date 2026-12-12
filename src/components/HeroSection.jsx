import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, PhoneCall } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { KixLogo } from './KixLogo';

export function HeroSection() {
  return (
    <section id="home" className="hero" aria-label="KIX Corporate Portfolio Cover">
      <div className="hero__bg">
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          width={2004}
          height={1050}
          loading="eager"
        />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              <span>{HERO_DATA.portfolioBadge}</span>
            </div>

            <div className="hero__logo-wrap">
              <KixLogo variant="light" height={64} />
            </div>

            <p className="hero__kicker">{HERO_DATA.kicker}</p>
            <div className="hero__accent-bar" aria-hidden="true" />

            <h1 className="hero__title">{HERO_DATA.headline}</h1>
            <p className="hero__subtitle">{HERO_DATA.subheadline}</p>

            <div className="hero__actions">
              <a href={HERO_DATA.primaryCta.href} className="btn btn--primary">
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a
                href={HERO_DATA.secondaryCta.href}
                className="btn btn--outline-light"
              >
                <PhoneCall size={16} aria-hidden="true" />
                <span>{HERO_DATA.secondaryCta.label}</span>
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="hero__meta-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Corporate portfolio edition details"
          >
            <div className="hero__meta-label">Corporate Portfolio</div>
            <div className="hero__meta-year">2026 / 27</div>
            <p style={{ margin: '0 0 16px', color: '#D4D4D4', fontSize: '0.9rem' }}>
              From a small shop called I Cafe to a modern technology and lifestyle
              showroom serving homes across Sri Lanka.
            </p>
            <div className="hero__meta-location">{HERO_DATA.footerLocation}</div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
