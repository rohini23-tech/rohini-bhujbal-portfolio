import React from 'react';

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function IconGitHub(props) {
  return (
    <svg {...baseProps} viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function IconLinkedIn(props) {
  return (
    <svg {...baseProps} viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  );
}

export function IconArrowUpRight(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function IconArrowUp(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function IconMapPin(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function IconCopy(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconSparkles(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7Z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" />
    </svg>
  );
}

export function IconPlay(props) {
  return (
    <svg {...baseProps} {...props}>
      <polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconDownload(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function IconSend(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export function IconGraduation(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m22 10-10-5L2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
      <path d="M22 10v6" />
    </svg>
  );
}

export function IconAward(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="8" r="5" />
      <path d="M15.5 12.5 17 21l-5-2.6L7 21l1.5-8.5" />
    </svg>
  );
}

export function IconBriefcase(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </svg>
  );
}

export function IconPlusCircle(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg>
  );
}

export function IconBrain(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M9.5 4a2.5 2.5 0 0 0-2.5 2.5c0 .3.06.6.17.87A3 3 0 0 0 5 10.2c0 .9.4 1.7 1.03 2.25A3 3 0 0 0 7.5 18H9.5" />
      <path d="M14.5 4a2.5 2.5 0 0 1 2.5 2.5c0 .3-.06.6-.17.87A3 3 0 0 1 19 10.2c0 .9-.4 1.7-1.03 2.25A3 3 0 0 1 16.5 18h-2" />
      <path d="M12 4v16" />
      <path d="M9.5 10h5" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

export function IconDatabase(props) {
  return (
    <svg {...baseProps} {...props}>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  );
}

export function IconLayers(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </svg>
  );
}

export function IconInfo(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function IconSkillGlyph({ id }) {
  switch (id) {
    case 'python':
      return (
        <svg {...baseProps}>
          <path d="M12 3c-3 0-3 1.3-3 3v2h6v1H7c-2 0-3 1.3-3 3.5S5 16 7 16h2v-2.2C9 12.1 10.3 11 12 11h3c1.6 0 2.5-1 2.5-2.5V6c0-1.7-1.1-3-5.5-3Z" />
          <path d="M12 21c3 0 3-1.3 3-3v-2H9v-1h8c2 0 3-1.3 3-3.5S19 8 17 8h-2v2.2c0 1.7-1.3 2.8-3 2.8H9c-1.6 0-2.5 1-2.5 2.5V18c0 1.7 1.1 3 5.5 3Z" />
          <circle cx="10.2" cy="6.2" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="17.8" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'html':
      return (
        <svg {...baseProps}>
          <path d="m8 9-4 3 4 3" />
          <path d="m16 9 4 3-4 3" />
          <path d="m13.5 6-3 12" />
        </svg>
      );
    case 'css':
      return (
        <svg {...baseProps}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M4 10h16" />
          <path d="M10 10v10" />
        </svg>
      );
    case 'javascript':
      return (
        <svg {...baseProps}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M10.5 9.5v5a1.5 1.5 0 0 1-3 0" />
          <path d="M16.5 10.7a1.5 1.5 0 0 0-2.7-.2c-.6 1 .1 1.7 1.4 2.1 1.3.4 2 1.2 1.4 2.2a1.7 1.7 0 0 1-3-.2" />
        </svg>
      );
    case 'sql':
      return <IconDatabase />;
    case 'machine-learning':
      return <IconBrain />;
    case 'pandas':
      return (
        <svg {...baseProps}>
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M4 9.5h16" />
          <path d="M4 14.5h16" />
          <path d="M9.5 4v16" />
        </svg>
      );
    case 'numpy':
      return (
        <svg {...baseProps}>
          <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
          <path d="M12 12 4 7.5" />
          <path d="m12 12 8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
    case 'scikit-learn':
      return (
        <svg {...baseProps}>
          <circle cx="6" cy="18" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="m7.5 16.5 3-3" />
          <path d="m13.5 10.5 3-3" />
          <circle cx="7" cy="7" r="1.5" />
          <circle cx="17" cy="17" r="1.5" />
        </svg>
      );
    case 'streamlit':
      return (
        <svg {...baseProps}>
          <path d="M4 17 12 5l8 12H4Z" />
          <path d="m9 17 3-5 3 5" />
        </svg>
      );
    case 'github':
      return <IconGitHub />;
    default:
      return <IconSparkles />;
  }
}
