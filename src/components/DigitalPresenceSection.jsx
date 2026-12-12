import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, ExternalLink, Globe, MessageCircle } from 'lucide-react';
import { DIGITAL_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP = {
  Globe,
  Clapperboard,
  MessageCircle,
};

export function DigitalPresenceSection({ onOpenLightbox }) {
  return (
    <section id="digital" className="section section--black">
      <div className="container">
        <div className="digital-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <SectionHeading
              eyebrow={DIGITAL_DATA.eyebrow}
              title={DIGITAL_DATA.title}
              subtitle={DIGITAL_DATA.subtitle}
            />

            <div className="digital-channels">
              {DIGITAL_DATA.channels.map((ch) => {
                const IconComponent = ICON_MAP[ch.icon] || Globe;
                const inner = (
                  <>
                    <div className="digital-channel-card__icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </div>
                    <div>
                      <div className="digital-channel-card__label">{ch.label}</div>
                      <div className="digital-channel-card__value">
                        <span>{ch.value}</span>
                        {ch.external && <ExternalLink size={14} aria-hidden="true" />}
                      </div>
                      <p className="digital-channel-card__desc">{ch.description}</p>
                    </div>
                  </>
                );

                if (ch.href) {
                  return (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="digital-channel-card"
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <div key={ch.label} className="digital-channel-card">
                    {inner}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.figure
            className="digital-promo-frame photo-frame photo-frame--dark photo-frame--clickable"
            style={{ margin: 0 }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onClick={() =>
              onOpenLightbox(
                [
                  {
                    src: DIGITAL_DATA.image.src,
                    alt: DIGITAL_DATA.image.alt,
                    caption: 'www.kix.lk — Original tech for every Sri Lankan',
                  },
                ],
                0
              )
            }
          >
            <div className="photo-frame__media photo-frame__media--square">
              <img
                src={DIGITAL_DATA.image.src}
                alt={DIGITAL_DATA.image.alt}
                width={1254}
                height={1254}
                loading="lazy"
              />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
