// ─── RPG CURSOR COMPONENT ───
// Custom cyan diamond cursor with purple energy trail particles
// Desktop only; disabled on touch devices and prefers-reduced-motion

import { useState, useEffect, useRef, useCallback } from 'react';

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

const TRAIL_MAX = 12;
const TRAIL_MAX_HOVER = 16;
const TRAIL_LIFETIME = 600; // ms

export default function RPGCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [trail, setTrail] = useState<TrailParticle[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailIdRef = useRef(0);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // Check for touch device / reduced motion
  const isTouchDevice = typeof window !== 'undefined' &&
    ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const shouldRender = !isTouchDevice && !prefersReducedMotion;

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e;
    setPos({ x: clientX, y: clientY });
    setVisible(true);
    lastPosRef.current = { x: clientX, y: clientY };

    // Add trail particle
    const now = Date.now();
    trailIdRef.current += 1;
    setTrail(prev => {
      const next = [...prev, { id: trailIdRef.current, x: clientX, y: clientY, createdAt: now }];
      const max = hovering ? TRAIL_MAX_HOVER : TRAIL_MAX;
      return next.slice(-max);
    });
  }, [hovering]);

  const handleMouseLeave = useCallback(() => {
    setVisible(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setVisible(true);
  }, []);

  // Track hover state on interactive elements
  useEffect(() => {
    if (!shouldRender) return;

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target?.closest?.('a, button, input, textarea, select, [role="button"], .system-window, .hover-target, [data-cursor-hover]')) {
        setHovering(true);
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target?.closest?.('a, button, input, textarea, select, [role="button"], .system-window, .hover-target, [data-cursor-hover]')) {
        setHovering(false);
      }
    };

    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, [shouldRender]);

  // Clean up old trail particles
  useEffect(() => {
    if (!shouldRender) return;
    const interval = setInterval(() => {
      const cutoff = Date.now() - TRAIL_LIFETIME;
      setTrail(prev => prev.filter(p => p.createdAt > cutoff));
    }, 50);
    return () => clearInterval(interval);
  }, [shouldRender]);

  useEffect(() => {
    if (!shouldRender) return;
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [shouldRender, handleMouseMove, handleMouseLeave, handleMouseEnter]);

  if (!shouldRender) return null;

  const cursorSize = hovering ? 28 : 16;

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 9999 }}>
      {/* Trail particles */}
      {trail.map(p => {
        const age = Date.now() - p.createdAt;
        const progress = Math.min(age / TRAIL_LIFETIME, 1);
        const opacity = 1 - progress;
        const scale = 1 - progress * 0.5;
        return (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: 4,
              height: 4,
              background: '#a855f7',
              opacity: opacity * 0.6,
              transform: `translate(-50%, -50%) scale(${scale})`,
              boxShadow: '0 0 6px rgba(168,85,247,0.5)',
              willChange: 'opacity, transform',
            }}
          />
        );
      })}

      {/* Main cursor diamond */}
      <div
        ref={cursorRef}
        className="absolute"
        style={{
          left: pos.x,
          top: pos.y,
          width: cursorSize,
          height: cursorSize,
          transform: `translate(-50%, -50%) rotate(45deg)`,
          background: hovering ? '#ff8c42' : '#00d4ff',
          opacity: visible ? 0.85 : 0,
          transition: 'width 0.15s, height 0.15s, background 0.15s, opacity 0.3s',
          boxShadow: hovering
            ? '0 0 12px rgba(255,140,66,0.6), 0 0 24px rgba(255,140,66,0.2)'
            : '0 0 8px rgba(0,212,255,0.5), 0 0 16px rgba(0,212,255,0.15)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Cursor inner dot */}
      <div
        className="absolute rounded-full bg-void"
        style={{
          left: pos.x,
          top: pos.y,
          width: cursorSize * 0.3,
          height: cursorSize * 0.3,
          transform: `translate(-50%, -50%)`,
          opacity: visible ? 1 : 0,
          transition: 'width 0.15s, height 0.15s, opacity 0.3s',
        }}
      />
    </div>
  );
}
