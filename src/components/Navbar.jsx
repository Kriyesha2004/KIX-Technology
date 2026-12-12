import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/portfolioData';
import { KixLogo } from './KixLogo';
import { DropdownMenu } from './DropdownMenu';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [activeNavId, setActiveNavId] = useState('home');
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Active section detection with IntersectionObserver
  useEffect(() => {
    const sectionToNav = new Map();
    NAV_ITEMS.forEach((item) => {
      item.sectionIds.forEach((secId) => sectionToNav.set(secId, item.id));
    });
    sectionToNav.set('contact', 'vision');

    const observedElements = [];
    sectionToNav.forEach((_, secId) => {
      const el = document.getElementById(secId);
      if (el) observedElements.push(el);
    });

    if (!observedElements.length) return undefined;

    const visibleRatios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });

        let bestId = null;
        let bestRatio = 0;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && sectionToNav.has(bestId)) {
          setActiveNavId(sectionToNav.get(bestId));
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    observedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
      >
        <div className="navbar__inner">
          <a href="#home" className="navbar__brand" aria-label="KIX Home">
            <KixLogo variant="light" height={30} />
            <span className="navbar__brand-divider" aria-hidden="true" />
            <span className="navbar__subtitle">
              TECHNOLOGY
              <br />
              &amp; LIFESTYLE
            </span>
          </a>

          <nav className="navbar__nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdownId === item.id;
              const isActive = activeNavId === item.id;

              if (!hasChildren) {
                return (
                  <div key={item.id} className="nav-item">
                    <a
                      href={item.href}
                      className={`nav-item__trigger${
                        isActive ? ' nav-item__trigger--active' : ''
                      }`}
                      onClick={() => setOpenDropdownId(null)}
                    >
                      {item.label}
                    </a>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className={`nav-item${isOpen ? ' nav-item--open' : ''}`}
                  onMouseEnter={() => setOpenDropdownId(item.id)}
                  onMouseLeave={() => setOpenDropdownId(null)}
                >
                  <button
                    type="button"
                    className={`nav-item__trigger${
                      isActive ? ' nav-item__trigger--active' : ''
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() =>
                      setOpenDropdownId(isOpen ? null : item.id)
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={13}
                      className="nav-item__chevron"
                      aria-hidden="true"
                    />
                  </button>
                  <DropdownMenu
                    isOpen={isOpen}
                    items={item.children}
                    onSelect={() => setOpenDropdownId(null)}
                  />
                </div>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <a
              href={SITE_META.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__ext-link"
            >
              <span>kix.lk</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--primary navbar__contact-btn">
              Contact Us
            </a>
          </div>

          <button
            type="button"
            className="navbar__hamburger"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        items={NAV_ITEMS}
        activeNavId={activeNavId}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
