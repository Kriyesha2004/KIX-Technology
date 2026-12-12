import React from 'react';
import { ArrowUp, ExternalLink, MessageCircle } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';
import { KixLogo } from './KixLogo';
import { Footer } from './Footer';

export function ContactSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-top">
          <div>
            <KixLogo variant="light" height={46} />
            <p className="contact-brand-sub">
              TECHNOLOGY &amp; LIFESTYLE | SRI LANKA
            </p>
            <h2 className="contact-tagline">{SITE_META.tagline}</h2>
            <p className="contact-subtagline">{SITE_META.subTagline}</p>

            <div className="contact-cta-row">
              <a
                href={SITE_META.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <span>Visit Website</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-light"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <button
                type="button"
                className="btn btn--outline-light"
                onClick={scrollToTop}
              >
                <ArrowUp size={16} aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-info-card__label">VISIT</div>
              <div className="contact-info-card__value">{SITE_META.address}</div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__label">CALL / WHATSAPP</div>
              <div className="contact-info-card__value">
                <a
                  href={SITE_META.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_META.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__label">WEB</div>
              <div className="contact-info-card__value">
                <a
                  href={SITE_META.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_META.websiteDisplay}
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__label">COMPANY</div>
              <div className="contact-info-card__value">
                {SITE_META.companyUpper}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </section>
  );
}
