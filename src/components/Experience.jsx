import React from 'react';
import { EXPERIENCE_SECTION } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import { IconBriefcase, IconPlusCircle, IconSparkles } from './Icons';
import './Experience.css';

export function Experience() {
  const { currentStatus, learningTracks, entries } = EXPERIENCE_SECTION;

  return (
    <section id="experience" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">Internship &amp; Learning</span>
          <h2 className="section-title">
            Growth &amp; <span className="text-gradient">Journey</span>
          </h2>
          <p className="section-subtitle">
            An honest snapshot of my current learning tracks and availability — structured
            so new internships and roles can be added seamlessly.
          </p>
        </header>

        <div className="journey-timeline">
          {/* Active status */}
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker--cyan" aria-hidden="true" />
            <GlassCard className="timeline-card timeline-card--featured" delay={50}>
              <div className="timeline-card__head">
                <div className="timeline-icon timeline-icon--cyan">
                  <IconBriefcase />
                </div>
                <div className="timeline-meta">
                  <span className="timeline-period">{currentStatus.period}</span>
                  <span className="chip chip--cyan">{currentStatus.label}</span>
                </div>
              </div>
              <h3 className="timeline-title">{currentStatus.title}</h3>
              <p className="timeline-org">{currentStatus.organization}</p>
              <p className="timeline-desc">{currentStatus.description}</p>
              <div className="timeline-tags">
                {currentStatus.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Configured real experience entries (empty by default until added) */}
          {entries.map((entry, idx) => (
            <div className="timeline-item" key={`${entry.role}-${idx}`}>
              <div className="timeline-marker timeline-marker--purple" aria-hidden="true" />
              <GlassCard className="timeline-card" delay={90 + idx * 70}>
                <div className="timeline-card__head">
                  <div className="timeline-icon timeline-icon--purple">
                    <IconBriefcase />
                  </div>
                  <span className="timeline-period">{entry.period}</span>
                </div>
                <h3 className="timeline-title">{entry.role}</h3>
                <p className="timeline-org">{entry.organization}</p>
                <p className="timeline-desc">{entry.description}</p>
                {entry.skills?.length > 0 && (
                  <div className="timeline-tags">
                    {entry.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </div>
          ))}

          {/* Current Self-Directed Learning Tracks */}
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker--purple" aria-hidden="true" />
            <div className="tracks-grid">
              {learningTracks.map((track, idx) => (
                <GlassCard
                  key={track.id}
                  className="timeline-card"
                  delay={110 + idx * 80}
                >
                  <div className="timeline-card__head">
                    <div className="timeline-icon timeline-icon--purple">
                      <IconSparkles />
                    </div>
                    <span className="timeline-period">{track.period}</span>
                  </div>
                  <h3 className="timeline-title">{track.title}</h3>
                  <p className="timeline-desc">{track.description}</p>
                  <div className="timeline-tags">
                    {track.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Editable Slot for future internship */}
          <div className="timeline-item">
            <div className="timeline-marker timeline-marker--dashed" aria-hidden="true" />
            <GlassCard className="timeline-card timeline-card--editable" delay={180}>
              <div className="editable-inline">
                <span className="editable-inline__icon" aria-hidden="true">
                  <IconPlusCircle />
                </span>
                <div>
                  <h3 className="timeline-title timeline-title--sm">
                    Editable Internship / Experience Slot
                  </h3>
                  <p className="timeline-desc">
                    Add internships, research work, or technical club roles in{' '}
                    <code>EXPERIENCE_SECTION.entries</code> inside{' '}
                    <code>src/data/portfolioData.js</code> to display them here automatically.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
