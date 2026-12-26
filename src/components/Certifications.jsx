import React from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import { IconArrowUpRight, IconAward, IconInfo } from './Icons';
import './Certifications.css';

export function Certifications() {
  const hasCerts = Array.isArray(CERTIFICATIONS) && CERTIFICATIONS.length > 0;

  return (
    <section id="certifications" className="section">
      <div className="container">
        <header className="section-header section-header--center">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">
            <span className="text-gradient">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Verified certificates and completed coursework credentials will be showcased here.
          </p>
        </header>

        {hasCerts ? (
          <div className="cert-grid">
            {CERTIFICATIONS.map((cert, idx) => (
              <GlassCard
                key={cert.id || `${cert.title}-${idx}`}
                as="article"
                className={`cert-card ${cert.isPlaceholder ? 'cert-card--editable' : ''}`}
                delay={70 + idx * 75}
              >
                <div className="cert-card__head">
                  <div className="cert-icon" aria-hidden="true">
                    <IconAward />
                  </div>
                  {cert.category && (
                    <span className={`chip ${cert.isPlaceholder ? 'chip--dashed' : 'chip--cyan'}`}>
                      {cert.category}
                    </span>
                  )}
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>

                <div className="cert-meta">
                  <span className="cert-date">{cert.date}</span>
                  {cert.credentialUrl && !cert.isPlaceholder ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                    >
                      <span>Verify</span>
                      <IconArrowUpRight />
                    </a>
                  ) : cert.credentialId ? (
                    <span className="cert-pending">{cert.credentialId}</span>
                  ) : null}
                </div>
              </GlassCard>
            ))}
          </div>
        ) : (
          <GlassCard className="cert-card cert-card--editable" style={{ maxWidth: 560, marginInline: 'auto', alignItems: 'center', textAlign: 'center', padding: '2.25rem 1.75rem' }} delay={60}>
            <div className="cert-icon" aria-hidden="true">
              <IconAward />
            </div>
            <h3 className="cert-title">Certifications Coming Soon</h3>
            <p className="cert-issuer">
              New verified certificates and completed coursework credentials will be added here.
            </p>
          </GlassCard>
        )}

        <div className="cert-note">
          <IconInfo />
          <span>
            Add certificates anytime by editing the <code>CERTIFICATIONS</code> array
            in <code>src/data/portfolioData.js</code>.
          </span>
        </div>
      </div>
    </section>
  );
}
