import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const glowRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const canUse =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canUse) return;
    setEnabled(true);

    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let hovering = false;
    let visible = false;
    let animId = 0;

    function onMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      const el = e.target;
      hovering = Boolean(
        el &&
          el.closest(
            'a, button, input, textarea, [role="button"], .skill-card, .project-card'
          )
      );
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = '1';
      }
    }

    function onLeave() {
      visible = false;
      if (glowRef.current) glowRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    }

    function loop() {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        const scale = hovering ? 1.55 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.classList.toggle('is-hovering', hovering);
      }
      animId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    animId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="cursor-fx" aria-hidden="true">
      <div ref={glowRef} className="cursor-glow" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}
