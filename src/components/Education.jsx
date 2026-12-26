import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import { IconGraduation, IconMapPin } from './Icons';
import './Education.css';

export function Education() {
  const entries = Array.isArray(EDUCATION) ? EDUCATION : EDUCATION ? [EDUCATION] : [];

  return (
    <section id="education" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="section-subtitle">
            Building a solid engineering foundation in Artificial Intelligence, Data
            Science, and core computer science principles.
          </p>
        </header>

        <div className="education-list">
          {entries.map((edu, idx) => {
            const major = edu.field || edu.major;
            const institution = edu.institution || edu.institutionPlaceholder;
            const timeline =
              edu.startYear && edu.endYear
                ? `${edu.startYear} – ${edu.endYear}`
                : edu.timelinePlaceholder || '';
            const summary = edu.description || edu.summary;
            const badgeText = edu.year || edu.status;
            const hasCoursework =
              Array.isArray(edu.coursework) && edu.coursework.length > 0;

            return (
              <GlassCard
                key={`${edu.degree}-${major}-${idx}`}
                className={`education-card ${hasCoursework ? '' : 'education-card--single'}`}
                delay={60 + idx * 70}
              >
                <div className="education-card__glow" aria-hidden="true" />
                <div className="education-main">
                  <div className="education-top">
                    <div className="education-icon" aria-hidden="true">
                      <IconGraduation />
                    </div>
                    <div className="education-badges">
                      {badgeText && <span className="chip chip--cyan">{badgeText}</span>}
                      {edu.status && edu.status !== badgeText && (
                        <span className="chip chip--purple">{edu.status}</span>
                      )}
                      {!edu.status && (
                        <span className="chip chip--purple">Undergraduate</span>
                      )}
                    </div>
                  </div>

                  <div className="education-titles">
                    <span className="education-kicker">{edu.degree}</span>
                    <h3 className="education-major">{major}</h3>
                    {institution && (
                      <p className="education-college">{institution}</p>
                    )}
                    <div className="education-meta">
                      {edu.location && (
                        <span className="education-meta__item">
                          <IconMapPin />
                          {edu.location}
                        </span>
                      )}
                      {edu.location && timeline && (
                        <span className="education-meta__dot" aria-hidden="true" />
                      )}
                      {timeline && (
                        <span className="education-meta__timeline">{timeline}</span>
                      )}
                    </div>
                  </div>

                  {summary && <p className="education-summary">{summary}</p>}
                </div>

                {hasCoursework && (
                  <div className="education-coursework">
                    <span className="education-coursework__label">Relevant Focus Areas</span>
                    <div className="education-coursework__grid">
                      {edu.coursework.map((course) => (
                        <div key={course} className="coursework-pill">
                          <span className="coursework-pill__dot" aria-hidden="true" />
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
