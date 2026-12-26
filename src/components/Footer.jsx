import React from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { IconArrowUp, IconGitHub, IconLinkedIn, IconMail } from './Icons';
import './Footer.css';

export function Footer({ onSocialClick }) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#hero" className="brand-mark">
              <span className="brand-badge">{PROFILE.monogram}</span>
              <span className="brand-text">
                {PROFILE.fullName}
                <span className="brand-dot">.</span>
              </span>
            </a>
            <p className="footer-tagline">
              Third-year AI &amp; Data Science engineering student building with Python,
              Machine Learning, and modern web technologies.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_LINKS.slice(0, 6).map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-actions">
            <button
              type="button"
              className="social-icon-btn"
              aria-label="GitHub profile"
              onClick={() => onSocialClick('github')}
            >
              <IconGitHub />
            </button>
            <button
              type="button"
              className="social-icon-btn"
              aria-label="LinkedIn profile"
              onClick={() => onSocialClick('linkedin')}
            >
              <IconLinkedIn />
            </button>
            <a
              href={`mailto:${PROFILE.socials.email.address}`}
              className="social-icon-btn"
              aria-label="Send email"
            >
              <IconMail />
            </a>
            <button
              type="button"
              className="back-to-top"
              aria-label="Back to top"
              title="Back to top"
              onClick={scrollToTop}
            >
              <IconArrowUp />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-credit">Designed &amp; Developed by Rohini Bhujbal</p>
          <span className="footer-location">{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
