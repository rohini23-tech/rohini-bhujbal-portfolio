import React, { useEffect, useState } from 'react';
import { IconArrowUpRight, IconClose, IconDownload, IconSparkles } from './Icons';
import './SentimentDemoModal.css';

const POSITIVE_WORDS = {
  amazing: 2.2,
  awesome: 2.0,
  brilliant: 2.1,
  clean: 1.2,
  clear: 1.1,
  excellent: 2.2,
  excited: 1.8,
  fast: 1.3,
  friendly: 1.4,
  good: 1.4,
  great: 1.9,
  happy: 1.8,
  helpful: 1.6,
  impressive: 1.9,
  innovative: 1.6,
  intuitive: 1.6,
  like: 1.0,
  love: 2.1,
  loved: 2.1,
  outstanding: 2.3,
  perfect: 2.2,
  positive: 1.6,
  polished: 1.6,
  reliable: 1.5,
  smooth: 1.4,
  stunning: 2.0,
  superb: 2.2,
  useful: 1.5,
  wonderful: 2.1,
};

const NEGATIVE_WORDS = {
  awful: 2.2,
  bad: 1.6,
  broken: 2.0,
  bug: 1.4,
  buggy: 1.9,
  confusing: 1.5,
  crash: 1.8,
  crashed: 1.9,
  disappointed: 2.0,
  disappointing: 2.0,
  error: 1.4,
  fail: 1.8,
  failed: 1.9,
  frustrating: 1.8,
  hard: 1.1,
  hate: 2.2,
  horrible: 2.3,
  issue: 1.2,
  lag: 1.4,
  laggy: 1.6,
  poor: 1.7,
  problem: 1.3,
  slow: 1.5,
  terrible: 2.2,
  unusable: 2.2,
  useless: 2.0,
  worst: 2.4,
};

const NEGATIONS = new Set(['not', 'no', 'never', "don't", "didn't", "isn't", "wasn't", 'hardly']);

const SAMPLE_INPUTS = [
  'This sentiment dashboard is super clean, fast, and genuinely useful for NLP experiments!',
  'The interface feels a bit slow and confusing when loading large CSV files.',
  'The dataset contains 1,200 product reviews scheduled for preprocessing.',
];

function analyzeSentiment(text) {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let score = 0;
  const matched = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const word = tokens[i];
    const prev = i > 0 ? tokens[i - 1] : '';
    const negated = NEGATIONS.has(prev);

    if (POSITIVE_WORDS[word]) {
      const weight = POSITIVE_WORDS[word] * (negated ? -0.95 : 1);
      score += weight;
      matched.push({ word: negated ? `${prev} ${word}` : word, delta: weight });
    } else if (NEGATIVE_WORDS[word]) {
      const weight = -NEGATIVE_WORDS[word] * (negated ? -0.8 : 1);
      score += weight;
      matched.push({ word: negated ? `${prev} ${word}` : word, delta: weight });
    }
  }

  const probability = 1 / (1 + Math.exp(-score * 0.92));
  let label = 'Neutral';
  let confidence = 0.56;

  if (score >= 0.65) {
    label = 'Positive';
    confidence = Math.min(0.98, Math.max(0.62, probability));
  } else if (score <= -0.65) {
    label = 'Negative';
    confidence = Math.min(0.98, Math.max(0.62, 1 - probability));
  } else {
    confidence = Math.min(0.76, Math.max(0.51, 0.72 - Math.abs(score) * 0.16));
  }

  return {
    label,
    confidence: Math.round(confidence * 100),
    score: Number(score.toFixed(2)),
    matched: matched.slice(0, 6),
  };
}

export function SentimentDemoModal({ project, onClose }) {
  const [text, setText] = useState(SAMPLE_INPUTS[0]);
  const [result, setResult] = useState(() => analyzeSentiment(SAMPLE_INPUTS[0]));
  const [history, setHistory] = useState(() => {
    const initial = analyzeSentiment(SAMPLE_INPUTS[0]);
    return [
      {
        id: 1,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: SAMPLE_INPUTS[0],
        label: initial.label,
        confidence: initial.confidence,
      },
    ];
  });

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

  function handleAnalyze(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    const analysis = analyzeSentiment(trimmed);
    setResult(analysis);
    setHistory((prev) => [
      {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: trimmed,
        label: analysis.label,
        confidence: analysis.confidence,
      },
      ...prev.slice(0, 7),
    ]);
  }

  function handleSample(sample) {
    setText(sample);
    const analysis = analyzeSentiment(sample);
    setResult(analysis);
  }

  function handleExportCsv() {
    const header = 'Timestamp,Sentiment,Confidence (%),Text\n';
    const rows = history
      .map(
        (row) =>
          `"${row.timestamp}","${row.label}",${row.confidence},"${row.text.replace(/"/g, '""')}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sentiment_prediction_history.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const labelKey = result.label.toLowerCase();

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="demo-badge">
              <IconSparkles />
              Interactive Browser Preview
            </span>
            <h3 id="demo-modal-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close demo preview"
            onClick={onClose}
          >
            <IconClose />
          </button>
        </div>

        <div className="modal-body demo-body">
          <p className="demo-note">
            Try this lightweight browser simulation of the{' '}
            <strong>Streamlit + TF-IDF + Logistic Regression</strong> workflow. Enter a
            sentence, analyze its sentiment, and download your session&apos;s{' '}
            <strong>CSV prediction history</strong>.
          </p>

          <form onSubmit={handleAnalyze} className="demo-form">
            <label htmlFor="sentiment-input" className="demo-label">
              Input Text
            </label>
            <textarea
              id="sentiment-input"
              rows="3"
              className="demo-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a review, comment, or sentence to analyze sentiment..."
            />

            <div className="demo-samples">
              {SAMPLE_INPUTS.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="demo-sample-chip"
                  onClick={() => handleSample(sample)}
                >
                  Sample {idx + 1}
                </button>
              ))}
            </div>

            <div className="demo-controls">
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={!text.trim()}
              >
                <IconSparkles />
                <span>Analyze Sentiment</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleExportCsv}
              >
                <IconDownload />
                <span>Export CSV History</span>
              </button>
            </div>
          </form>

          <div className={`demo-result demo-result--${labelKey}`} aria-live="polite">
            <div className="demo-result__head">
              <div>
                <span className="demo-result__kicker">Predicted Sentiment</span>
                <strong className="demo-result__label">{result.label}</strong>
              </div>
              <div className="demo-result__score">
                <span>Confidence</span>
                <strong>{result.confidence}%</strong>
              </div>
            </div>
            <div className="demo-bar" aria-hidden="true">
              <div
                className="demo-bar__fill"
                style={{ width: `${result.confidence}%` }}
              />
            </div>
            {result.matched.length > 0 && (
              <div className="demo-tokens">
                <span className="demo-tokens__label">Signal words:</span>
                {result.matched.map((item, i) => (
                  <span
                    key={`${item.word}-${i}`}
                    className={`demo-token ${item.delta >= 0 ? 'is-pos' : 'is-neg'}`}
                  >
                    {item.word}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="demo-history">
            <div className="demo-history__head">
              <span>Prediction History ({history.length})</span>
              <span className="demo-history__sub">Exportable as CSV</span>
            </div>
            <div className="demo-history__list">
              {history.map((item) => (
                <div key={item.id} className="history-row">
                  <span className={`history-pill history-pill--${item.label.toLowerCase()}`}>
                    {item.label} · {item.confidence}%
                  </span>
                  <span className="history-text">{item.text}</span>
                  <span className="history-time">{item.timestamp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="demo-foot">
            {project.liveDemoConfigured ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>Open Deployed Streamlit App</span>
                <IconArrowUpRight />
              </a>
            ) : (
              <span className="demo-config-hint">
                Configure your live Streamlit URL inside{' '}
                <code>src/data/portfolioData.js</code> to add a direct external link.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
