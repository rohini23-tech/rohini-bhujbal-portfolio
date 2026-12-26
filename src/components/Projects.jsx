import React from 'react';
import { PROJECTS, UPCOMING_PROJECT_SLOTS } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import {
  IconArrowUpRight,
  IconCheck,
  IconGitHub,
  IconPlay,
  IconPlusCircle,
  IconSparkles,
} from './Icons';
import './Projects.css';

export function Projects({ onOpenDemo, onProjectLinkClick }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle">
            Hands-on builds combining Machine Learning workflows, clean Python engineering,
            and thoughtful interactive design.
          </p>
        </header>

        <div className="projects-stack">
          {PROJECTS.map((project) => (
            <GlassCard
              key={project.id}
              as="article"
              className="project-card project-card--featured"
              delay={60}
            >
              <div className="project-media">
                <div className="project-media__glow" aria-hidden="true" />
                <div className="project-media__frame">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    width="960"
                    height="540"
                  />
                  <div className="project-media__overlay">
                    <span className="project-index-badge">Project {project.index}</span>
                    {project.hasInteractivePreview && (
                      <button
                        type="button"
                        className="media-play-pill"
                        onClick={() => onOpenDemo(project)}
                      >
                        <IconPlay />
                        <span>Try Interactive Preview</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-kicker">
                  <IconSparkles />
                  <span>{project.badge}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>
                      <span className="highlight-icon" aria-hidden="true">
                        <IconCheck />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tags" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onOpenDemo(project)}
                  >
                    <IconPlay />
                    <span>Live Demo</span>
                    <IconArrowUpRight />
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onProjectLinkClick(project, 'github')}
                  >
                    <IconGitHub />
                    <span>GitHub</span>
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Editable Upcoming Project Slots (no fabricated projects) */}
        <div className="upcoming-grid">
          {UPCOMING_PROJECT_SLOTS.map((slot, idx) => (
            <GlassCard
              key={slot.index}
              className="upcoming-card"
              delay={120 + idx * 80}
            >
              <div className="upcoming-card__head">
                <span className="upcoming-card__index">{slot.index}</span>
                <span className="chip chip--dashed">{slot.label}</span>
              </div>
              <div className="upcoming-card__icon" aria-hidden="true">
                <IconPlusCircle />
              </div>
              <h3 className="upcoming-card__title">{slot.title}</h3>
              <p className="upcoming-card__desc">{slot.description}</p>
              <div className="upcoming-card__tags">
                {slot.tags.map((tag) => (
                  <span key={tag} className="chip chip--dashed">
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
