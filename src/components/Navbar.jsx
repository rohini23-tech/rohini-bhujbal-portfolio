import React, { useEffect, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { IconArrowUpRight, IconClose, IconMenu } from './Icons';
import './Navbar.css';

const sectionIds = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 28);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`navbar-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="brand-mark" aria-label="Rohini Bhujbal — Home">
          <span className="brand-badge">{PROFILE.monogram}</span>
          <span className="brand-text">
            Rohini<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="nav-cta">
            <span>Let&apos;s Talk</span>
            <IconArrowUpRight />
          </a>

          <button
            type="button"
            className="nav-burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__backdrop" onClick={() => setMenuOpen(false)} />
        <nav className="mobile-drawer__panel" aria-label="Mobile navigation">
          <div className="mobile-drawer__head">
            <span className="brand-text">
              {PROFILE.fullName}
              <span className="brand-dot">.</span>
            </span>
            <button
              type="button"
              className="modal-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <IconClose />
            </button>
          </div>
          <div className="mobile-drawer__links">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`mobile-link ${activeId === link.id ? 'is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-link__idx">0{idx + 1}</span>
                <span>{link.label}</span>
                <IconArrowUpRight />
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="btn btn-primary mobile-drawer__cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>Start a Conversation</span>
            <IconArrowUpRight />
          </a>
        </nav>
      </div>
    </header>
  );
}
