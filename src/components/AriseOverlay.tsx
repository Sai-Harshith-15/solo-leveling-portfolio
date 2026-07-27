// ─── ARISE OVERLAY ───
// Full-viewport "ARISE" text animation with particle burst
// Triggers at Hero→Stats transition boundary

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AriseOverlayProps {
  /** Trigger element — when this reaches 60% viewport, fire animation */
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export default function AriseOverlay({ triggerRef }: AriseOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;
    const target = triggerRef?.current || undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: target,
          start: 'bottom 60%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      tl.fromTo(
        overlayRef.current,
        { scale: 0.3, opacity: 0 },
        { scale: 1.2, opacity: 1, duration: 0.6, ease: 'power3.inOut' }
      )
        .to(overlayRef.current, {
          scale: 1.4,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.in',
          delay: 0.1,
        });
    });

    return () => ctx.revert();
  }, [triggerRef]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center pointer-events-none"
      style={{ opacity: 0, transform: 'scale(0.3)' }}
      aria-hidden="true"
    >
      <h2
        className="font-display font-bold tracking-[0.3em] select-none"
        style={{
          fontSize: 'clamp(3rem, 15vw, 12rem)',
          color: '#7c3aed',
          textShadow: '0 0 60px rgba(124,58,237,0.6), 0 0 120px rgba(124,58,237,0.3), 0 0 200px rgba(168,85,247,0.2)',
          WebkitTextStroke: '2px rgba(168,85,247,0.3)',
        }}
      >
        ARISE
      </h2>
      {/* Particle burst: CSS-animated pseudo particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
              background: Math.random() > 0.5 ? '#7c3aed' : '#a855f7',
              left: `${50 + (Math.random() - 0.5) * 80}%`,
              top: `${50 + (Math.random() - 0.5) * 60}%`,
              animation: `arise-burst-${i % 3} 1.2s ease-out forwards`,
              animationDelay: `${Math.random() * 0.3}s`,
              opacity: 0,
              boxShadow: '0 0 8px rgba(168,85,247,0.6)',
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes arise-burst-0 {
          0% { transform: translate(0,0) scale(1); opacity: 0.8; }
          100% { transform: translate(${60 + Math.random() * 100}px, ${-80 - Math.random() * 120}px) scale(0); opacity: 0; }
        }
        @keyframes arise-burst-1 {
          0% { transform: translate(0,0) scale(1); opacity: 0.8; }
          100% { transform: translate(${-60 - Math.random() * 100}px, ${-60 - Math.random() * 100}px) scale(0); opacity: 0; }
        }
        @keyframes arise-burst-2 {
          0% { transform: translate(0,0) scale(1); opacity: 0.8; }
          100% { transform: translate(${Math.random() * 120 - 60}px, ${-100 - Math.random() * 80}px) scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
