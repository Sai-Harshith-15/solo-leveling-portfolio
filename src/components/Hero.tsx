// ─── HERO SECTION ───
// Shadow Monarch awakening — accepts forwarded ref for AriseOverlay trigger

import { useEffect, useRef, forwardRef } from 'react';
import gsap from 'gsap';
import { hunterProfile } from '../data/rpg-data';
import SystemWindow from './SystemWindow';
import RankBadge from './RankBadge';

const Hero = forwardRef<HTMLElement>(function Hero(_props, ref) {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  // Merge forwarded ref with local ref
  const setRefs = (el: HTMLElement | null) => {
    (sectionRef as React.MutableRefObject<HTMLElement | null>).current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-image', { opacity: 0, scale: 1.08, duration: 1.4, ease: 'power3.out' }, 0);
      tl.from('.hero-line', { opacity: 0, x: -20, duration: 0.8 }, 0.3);
      tl.from('.hero-label', { opacity: 0, y: 20, duration: 0.6 }, 0.4);

      if (nameRef.current) {
        const text = nameRef.current.textContent || '';
        nameRef.current.innerHTML = '';
        const chars = text.split('');
        chars.forEach((char) => {
          const span = document.createElement('span');
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.style.display = 'inline-block';
          span.className = 'hero-char';
          nameRef.current!.appendChild(span);
        });

        tl.from('.hero-char', {
          opacity: 0,
          y: 20,
          rotationX: -40,
          stagger: 0.03,
          duration: 0.5,
          ease: 'power4.out',
        }, 0.6);
      }

      tl.from('.hero-role', { opacity: 0, y: 15, duration: 0.6 }, 1.1);
      tl.from('.hero-text', { opacity: 0, y: 20, duration: 0.7 }, 1.3);
      tl.from('.hero-actions', { opacity: 0, y: 20, duration: 0.7 }, 1.5);
      tl.from('.hero-stats', { opacity: 0, scale: 0.85, duration: 0.5, ease: 'back.out(1.5)' }, 1.7);
      tl.from('.hero-scroll', { opacity: 0, duration: 0.8 }, 2.0);
      tl.from('.hero-beam', { scaleY: 0, transformOrigin: 'top', duration: 0.8 }, 1.5);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={setRefs}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '6rem' }}
    >
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">
        {/* LEFT */}
        <div className="flex flex-col justify-center py-16 lg:py-0 lg:pr-16">
          <div className="hero-line w-12 h-px bg-cyan mb-8" />

          <div className="hero-label flex items-center gap-3 mb-6">
            <p className="font-display text-xs tracking-[0.12em] uppercase text-cyan">CLASS DESIGNATION</p>
            <RankBadge size="md" />
          </div>

          <h1
            ref={nameRef}
            className="hero-name font-display font-light text-[clamp(2.5rem,8vw,6rem)] leading-[0.95] tracking-[-0.04em] text-ice mb-4"
          >
            Sai Harshith Vanga
          </h1>

          <p className="hero-role font-display text-lg text-ice-muted mb-6">
            <span className="text-cyan">&gt;</span>{' '}
            <span className="text-shadow-light">{hunterProfile.class}</span>
            <span className="inline-block w-2 h-5 ml-1 bg-cyan animate-pulse align-middle" />
          </p>

          <p className="hero-text body-text mb-10">
            {hunterProfile.tagline}
          </p>

          <div className="hero-actions flex flex-wrap gap-4 relative">
            <a href="/resume.pdf" download className="btn-primary relative z-10">
              Download Resume
            </a>
            <a href="#quests" className="btn-ghost">
              View Quests →
            </a>
          </div>

          <div className="hero-stats mt-12 max-w-md">
            <SystemWindow title="PLAYER STATS" variant="default" noAnimation>
              <div className="grid grid-cols-3 gap-6 py-3">
                {[
                  { value: `${hunterProfile.yearsActive}+`, label: 'Years Active' },
                  { value: `${hunterProfile.dungeonsCleared}+`, label: 'Dungeons Cleared' },
                  { value: `${hunterProfile.techMastered}+`, label: 'Tech Mastered' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display text-2xl text-ice font-light">{s.value}</div>
                    <div className="text-ice-faint text-[10px] mt-1 font-display uppercase tracking-wider">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-cyan/10 flex justify-between items-center">
                <span className="font-display text-[9px] text-ice-faint uppercase tracking-wider">
                  ID: {hunterProfile.hunterId}
                </span>
                <span className="font-display text-[9px] text-amber uppercase tracking-wider">
                  Guild: {hunterProfile.guild}
                </span>
              </div>
            </SystemWindow>
          </div>
        </div>

        {/* RIGHT: Image */}
        <div className="hero-image relative lg:w-[420px] lg:h-[560px] w-full h-[50vh] overflow-visible">
          <div
            className="absolute -inset-3 pointer-events-none"
            style={{
              clipPath: 'polygon(3% 0%, 97% 0%, 100% 5%, 100% 95%, 97% 100%, 3% 100%, 0% 95%, 0% 5%)',
              border: '1.5px solid rgba(124,58,237,0.4)',
              boxShadow: '0 0 30px rgba(124,58,237,0.15)',
            }}
          />

          <div className="relative w-full h-full overflow-hidden"
            style={{
              clipPath: 'polygon(3% 0%, 97% 0%, 100% 5%, 100% 95%, 97% 100%, 3% 100%, 0% 95%, 0% 5%)',
            }}
          >
            <img
              src={hunterProfile.avatarPath}
              alt={hunterProfile.playerName}
              className="w-full h-full object-cover"
              style={{ filter: 'contrast(1.1) brightness(0.85) saturate(0.9)' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.15) 0%, transparent 50%, rgba(0,212,255,0.06) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to left, transparent 0%, rgba(6,6,11,0.7) 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Purple Light Beam — Solo Leveling signature */}
      <div
        className="hero-beam absolute top-0 left-1/2 pointer-events-none z-10"
        style={{
          width: 'min(200px, 25vw)',
          height: '70vh',
          marginLeft: 'calc(min(200px, 25vw) / -2)',
          background: 'linear-gradient(180deg, rgba(124,58,237,0.6) 0%, rgba(124,58,237,0.35) 30%, rgba(139,92,246,0.15) 60%, rgba(0,212,255,0.05) 85%, transparent 100%)',
          filter: 'blur(25px)',
          animation: 'beamPulse 3s ease-in-out infinite',
        }}
      />
      {/* Beam core — sharper */}
      <div
        className="hero-beam absolute top-0 left-1/2 pointer-events-none z-10"
        style={{
          width: 'min(60px, 8vw)',
          height: '65vh',
          marginLeft: 'calc(min(60px, 8vw) / -2)',
          background: 'linear-gradient(180deg, rgba(168,85,247,0.9) 0%, rgba(124,58,237,0.5) 35%, rgba(0,212,255,0.15) 65%, transparent 100%)',
          filter: 'blur(8px)',
          animation: 'beamPulse 3s ease-in-out infinite 0.5s',
        }}
      />
      {/* Beam origin glow dot */}
      <div
        className="hero-beam absolute top-0 left-1/2 pointer-events-none z-10"
        style={{
          width: '16px',
          height: '16px',
          marginLeft: '-8px',
          marginTop: '-4px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, #a78bfa, #7c3aed, transparent)',
          boxShadow: '0 0 40px #8b5cf6, 0 0 80px #7c3aed, 0 0 120px rgba(124,58,237,0.5)',
          animation: 'beamPulse 3s ease-in-out infinite',
        }}
      />

      {/* Scroll hint */}
      <div className="hero-scroll absolute bottom-10 left-8 opacity-30">
        <div className="w-5 h-8 border border-ice-faint rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-ice-faint rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
});

export default Hero;
