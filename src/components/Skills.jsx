import React, { useMemo, useState } from 'react';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import { IconSkillGlyph } from './Icons';
import './Skills.css';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <header className="section-header section-header--center">
          <span className="section-eyebrow">Technical Toolkit</span>
          <h2 className="section-title">
            Skills &amp; <span className="text-gradient">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Languages, Machine Learning libraries, and web tools I actively use to design,
            analyze, and ship projects.
          </p>
        </header>

        <div className="skills-tabs" role="tablist" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skills-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <GlassCard
              key={skill.id}
              as="article"
              className={`skill-card skill-card--${skill.accent}`}
              delay={Math.min(idx * 45, 320)}
              reveal={false}
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              <div className="skill-card__top">
                <div className="skill-card__icon">
                  <IconSkillGlyph id={skill.id} />
                </div>
                <span className="skill-card__badge">{skill.focus}</span>
              </div>

              <div className="skill-card__meta">
                <h3 className="skill-card__name">{skill.name}</h3>
                <span className="skill-card__category">{skill.categoryLabel}</span>
              </div>

              <p className="skill-card__desc">{skill.summary}</p>

              <div className="skill-meter" aria-hidden="true">
                <div
                  className="skill-meter__fill"
                  style={{ '--level': `${skill.level}%` }}
                />
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
