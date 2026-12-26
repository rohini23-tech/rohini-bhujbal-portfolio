import React from 'react';
import { useInView } from '../hooks/useInView';

export function GlassCard({
  as: Tag = 'div',
  className = '',
  delay = 0,
  reveal = true,
  children,
  style,
  ...rest
}) {
  const [ref, isVisible] = useInView();

  function handlePointerMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  }

  const revealClasses = reveal ? `reveal ${isVisible ? 'is-visible' : ''}` : '';

  return (
    <Tag
      ref={reveal ? ref : undefined}
      onPointerMove={handlePointerMove}
      className={`glass-card ${revealClasses} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
