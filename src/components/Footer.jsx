import React from 'react';
import { SITE_META } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="footer-bottom">
      <span className="footer-bottom__company">{SITE_META.companyUpper}</span>
      <span>
        &copy; 2026/27 {SITE_META.companyName} · Minuwangoda, Sri Lanka. All
        rights reserved.
      </span>
    </footer>
  );
}
