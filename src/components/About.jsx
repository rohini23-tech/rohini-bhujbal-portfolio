import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import { IconBrain, IconDatabase, IconLayers } from './Icons';
import './About.css';

const pillarIcons = {
  ai: IconBrain,
  ml: IconBrain,
  python: IconDatabase,
  data: IconDatabase,
  web: IconLayers,
};

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Driven by curiosity for <span className="text-gradient">data &amp; code</span>
          </h2>
          <p className="section-subtitle">
            Combining Machine Learning foundations, clean Python engineering, and modern
            web craft to build practical software.
          </p>
        </header>

        <div className="about-bento">
          <GlassCard className="about-narrative" delay={60}>
            <div className="about-narrative__badge">
              <span className="mono-tag">// PROFILE.SUMMARY</span>
              <span className="about-year-pill">{PROFILE.year} · B.E.</span>
            </div>
            <h3 className="about-narrative__heading">
              Third-Year Artificial Intelligence &amp; Data Science Engineering Student
            </h3>
            <div className="about-narrative__copy">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="about-narrative__footer">
              <span className="chip chip--cyan">Python</span>
              <span className="chip chip--purple">Machine Learning</span>
              <span className="chip">Web Development</span>
              <span className="chip">Data Science</span>
            </div>
          </GlassCard>

          <div className="about-facts-grid">
            {PROFILE.quickFacts.map((fact, idx) => (
              <GlassCard key={fact.label} className="fact-card" delay={90 + idx * 55}>
                <span className="fact-card__label">{fact.label}</span>
                <strong className="fact-card__value">{fact.value}</strong>
              </GlassCard>
            ))}
          </div>

          <div className="about-pillars">
            {PROFILE.focusPillars.map((pillar, idx) => {
              const Icon = pillarIcons[pillar.id] || IconLayers;
              return (
                <GlassCard
                  key={pillar.id}
                  className={`pillar-card pillar-card--${pillar.accent}`}
                  delay={140 + idx * 80}
                >
                  <div className="pillar-card__icon">
                    <Icon />
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
