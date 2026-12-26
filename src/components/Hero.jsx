import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import {
  IconArrowRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconSparkles,
} from './Icons';
import './Hero.css';

export function Hero({ onSocialClick }) {
  const typedRole = useTypewriter(PROFILE.rotatingRoles, {
    typeSpeed: 68,
    deleteSpeed: 38,
    pauseMs: 1750,
  });

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">

        <div className="hero-copy">

          <div className="hero-status hero-stagger" style={{ '--delay': '40ms' }}>
            <span className="status-beacon" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title hero-stagger" style={{ '--delay': '120ms' }}>
            Hi, I'm{' '}
            <span className="text-gradient hero-name">
              {PROFILE.fullName}
            </span>
          </h1>

          <div className="hero-typing hero-stagger" style={{ '--delay': '200ms' }}>
            <span className="hero-typing__prefix">&gt;</span>
            <span className="hero-typing__text">{typedRole}</span>
            <span className="hero-typing__caret" />
          </div>

          <p className="hero-intro hero-stagger" style={{ '--delay': '280ms' }}>
            {PROFILE.heroIntro}
          </p>

          <div className="hero-meta hero-stagger" style={{ '--delay': '340ms' }}>
            <span className="hero-meta__item">
              <IconMapPin />
              {PROFILE.location}
            </span>

            <span className="hero-meta__sep" />

            <span className="hero-meta__item">
              <IconSparkles />
              B.E. AI &amp; DS · {PROFILE.year}
            </span>
          </div>

          <div className="hero-actions hero-stagger" style={{ '--delay': '410ms' }}>

            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <IconArrowRight />
            </a>

            <a href="#contact" className="btn btn-secondary">
              <IconMail />
              <span>Contact Me</span>
            </a>

            <a
              href="/images/Rohini-Bhujbal-Resume.pdf"
              download
              className="btn btn-secondary resume-button"
            >
              Download Resume
            </a>

          </div>

          <div className="hero-socials hero-stagger" style={{ '--delay': '480ms' }}>

            <span className="hero-socials__label">Connect With Me</span>

            <div className="hero-socials__icons">

              <button
                type="button"
                className="social-icon-btn"
                aria-label="GitHub profile"
                title="GitHub"
                onClick={() => onSocialClick('github')}
              >
                <IconGitHub />
              </button>

              <button
                type="button"
                className="social-icon-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                onClick={() => onSocialClick('linkedin')}
              >
                <IconLinkedIn />
              </button>

              <button
                type="button"
                className="social-icon-btn"
                aria-label="Email"
                title="Email"
                onClick={() => onSocialClick('email')}
              >
                <IconMail />
              </button>

            </div>
          </div>
        </div>

        <div className="hero-visual hero-stagger" style={{ '--delay': '220ms' }}>

          <div className="avatar-stage">

            <div className="avatar-glow-backdrop" />

            <div className="avatar-orbit avatar-orbit--outer">
              <span className="orbit-node orbit-node--cyan" />
              <span className="orbit-node orbit-node--purple" />
            </div>

            <div className="avatar-orbit avatar-orbit--inner" />

            <div className="avatar-frame">

              <div className="avatar-frame__ring" />

              <div className="avatar-frame__media">
                <img
                  src={PROFILE.avatarImage}
                  alt="Rohini Bhujbal profile"
                  loading="eager"
                  width="520"
                  height="520"
                />
              </div>

              {PROFILE.avatarIsPlaceholder && (
                <span className="avatar-placeholder-tag">
                  Profile Placeholder
                </span>
              )}

            </div>

            <div className="float-pill float-pill--top">
              <span className="float-pill__dot float-pill__dot--cyan" />
              <div>
                <strong>AI &amp; Data Science</strong>
                <small>B.E. · Third Year</small>
              </div>
            </div>

            <div className="float-pill float-pill--bottom">
              <span className="float-pill__dot float-pill__dot--purple" />
              <div>
                <strong>Python · ML · Web</strong>
                <small>Building Real Projects</small>
              </div>
            </div>

          </div>
        </div>

      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue__mouse">
          <span className="scroll-cue__wheel" />
        </span>
        <span className="scroll-cue__label">Scroll</span>
      </a>

    </section>
  );
}
