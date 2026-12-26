import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconSend,
} from './Icons';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (values.message.trim().length < 15) {
    errors.message = 'Please write at least 15 characters so I can respond meaningfully.';
  }
  return errors;
}

export function Contact({ onSocialClick }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent
  const [copied, setCopied] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) {
      const nextErrors = validateForm(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('sent');
    }, 550);
  }

  function handleReset() {
    setValues(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setStatus('idle');
  }

  function handleCopyEmail() {
    const email = PROFILE.socials.email.address;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const mailtoHref = `mailto:${PROFILE.socials.email.address}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Rohini,\n\n${values.message}\n\nBest,\n${values.name} (${values.email})`
  )}`;

  return (
    <section id="contact" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s build something <span className="text-gradient">meaningful</span>
          </h2>
          <p className="section-subtitle">
            Open to internship opportunities, collaborative AI/ML builds, and software
            engineering conversations.
          </p>
        </header>

        <div className="contact-grid">
          {/* Direct Channels */}
          <div className="contact-info">
            <GlassCard className="contact-card contact-card--email" delay={60}>
              <div className="contact-card__icon contact-card__icon--cyan">
                <IconMail />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Email</span>
                <a
                  href={`mailto:${PROFILE.socials.email.address}`}
                  className="contact-card__value"
                >
                  {PROFILE.socials.email.address}
                </a>
                {!PROFILE.socials.email.configured && (
                  <small className="contact-editable-hint">
                    Placeholder email — update in portfolioData.js
                  </small>
                )}
              </div>
              <button
                type="button"
                className="icon-copy-btn"
                aria-label="Copy email address"
                onClick={handleCopyEmail}
              >
                {copied ? <IconCheck /> : <IconCopy />}
              </button>
            </GlassCard>

            <GlassCard
              as="button"
              type="button"
              className="contact-card contact-card--btn"
              delay={110}
              onClick={() => onSocialClick('linkedin')}
            >
              <div className="contact-card__icon contact-card__icon--blue">
                <IconLinkedIn />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">LinkedIn</span>
                <span className="contact-card__value">{PROFILE.socials.linkedin.handle}</span>
              </div>
              <IconArrowUpRight className="contact-card__arrow" />
            </GlassCard>

            <GlassCard
              as="button"
              type="button"
              className="contact-card contact-card--btn"
              delay={160}
              onClick={() => onSocialClick('github')}
            >
              <div className="contact-card__icon contact-card__icon--purple">
                <IconGitHub />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">GitHub</span>
                <span className="contact-card__value">{PROFILE.socials.github.handle}</span>
              </div>
              <IconArrowUpRight className="contact-card__arrow" />
            </GlassCard>

            <GlassCard className="contact-card" delay={210}>
              <div className="contact-card__icon contact-card__icon--cyan">
                <IconMapPin />
              </div>
              <div className="contact-card__body">
                <span className="contact-card__label">Location</span>
                <span className="contact-card__value">{PROFILE.location}</span>
              </div>
            </GlassCard>
          </div>

          {/* Validated Contact Form */}
          <GlassCard className="contact-form-card" delay={90}>
            {status === 'sent' ? (
              <div className="form-success" role="status" aria-live="polite">
                <div className="form-success__icon" aria-hidden="true">
                  <IconCheck />
                </div>
                <h3>Message validated &amp; ready!</h3>
                <p>
                  Thank you, <strong>{values.name}</strong>. This static portfolio does not
                  send emails directly from a backend server yet — click below to open your
                  message pre-filled in your email client, or send another note.
                </p>
                <div className="form-success__actions">
                  <a href={mailtoHref} className="btn btn-primary btn-sm">
                    <IconMail />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleReset}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      className={errors.name ? 'has-error' : ''}
                    />
                    {errors.name && (
                      <span id="err-name" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      className={errors.email ? 'has-error' : ''}
                    />
                    {errors.email && (
                      <span id="err-email" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Internship opportunity / Project collaboration"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'err-subject' : undefined}
                    className={errors.subject ? 'has-error' : ''}
                  />
                  {errors.subject && (
                    <span id="err-subject" className="field-error" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <div className="label-row">
                    <label htmlFor="contact-message">Message</label>
                    <span className="char-count">{values.message.length} chars</span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your team, project, or idea..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    className={errors.message ? 'has-error' : ''}
                  />
                  {errors.message && (
                    <span id="err-message" className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-submit"
                  disabled={status === 'submitting'}
                >
                  <IconSend />
                  <span>{status === 'submitting' ? 'Validating...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
