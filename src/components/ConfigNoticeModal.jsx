import React, { useEffect, useState } from 'react';
import { IconCheck, IconClose, IconCopy, IconInfo } from './Icons';

export function ConfigNoticeModal({ notice, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  function handleCopy() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(notice.value).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel modal-panel--sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--accent-cyan)',
                marginBottom: '0.35rem',
              }}
            >
              <IconInfo style={{ width: 14, height: 14 }} />
              Editable Link
            </span>
            <h3 id="notice-modal-title" className="modal-title">
              {notice.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <IconClose />
          </button>
        </div>

        <div
          className="modal-body"
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.65 }}>
            {notice.description}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              padding: '0.75rem 0.95rem',
              borderRadius: '12px',
              background: 'rgba(5, 10, 26, 0.85)',
              border: '1px solid rgba(148, 163, 255, 0.22)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--accent-cyan)',
              wordBreak: 'break-all',
            }}
          >
            <span>{notice.value}</span>
            <button
              type="button"
              className="icon-copy-btn"
              aria-label="Copy link"
              onClick={handleCopy}
            >
              {copied ? <IconCheck /> : <IconCopy />}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
