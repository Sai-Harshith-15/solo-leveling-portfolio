import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import LightRay from './LightRay';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(imgRef.current, { opacity: 0, scale: 0.8, duration: 1.2 })
      .from(titleRef.current, { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
      .from(subtitleRef.current, { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from(btnRef.current, { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
      .from(statsRef.current, { opacity: 0, y: 20, duration: 0.6 }, '-=0.3');
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Light Ray from top */}
      <LightRay />

      <div className="max-w-6xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left: Image */}
        <div ref={imgRef} className="relative flex-shrink-0">
          {/* Aura rings */}
          <div className="absolute -inset-8 aura-ring" style={{ width: 'calc(100% + 4rem)', height: 'calc(100% + 4rem)', top: '-2rem', left: '-2rem' }} />
          <div className="absolute -inset-12 aura-ring opacity-50" style={{ width: 'calc(100% + 6rem)', height: 'calc(100% + 6rem)', top: '-3rem', left: '-3rem', animationDelay: '0.5s' }} />
          
          {/* Image container */}
          <div className="relative w-64 h-80 lg:w-72 lg:h-96 rounded-2xl overflow-hidden border-2 border-purple-primary/30 glow-purple">
            <img
              src="/images/sai-solo-leveling.jpg"
              alt="Sai Harshith Vanga"
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/80 via-transparent to-purple-dark/30" />
          </div>
        </div>

        {/* Right: Text */}
        <div className="flex-1 text-center lg:text-left">
          <p className="text-cyan-accent text-sm font-medium mb-3 tracking-widest uppercase">
            Available for freelance &amp; full-time
          </p>
          
          <h1 ref={titleRef} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
            <span className="gradient-text">Full Stack AI</span>
            <br />
            <span className="text-text-primary">Developer</span>
          </h1>
          
          <p ref={subtitleRef} className="text-text-secondary text-lg max-w-lg mx-auto lg:mx-0 mb-8">
            Building intelligent applications with React, Python, and AI Integration. 
            Specializing in agentic AI, RAG systems, and modern full-stack technologies.
          </p>

          {/* Stats */}
          <div ref={statsRef} className="flex gap-6 mb-8 justify-center lg:justify-start">
            {[
              { value: '2+', label: 'Years Exp' },
              { value: '15+', label: 'Tech Stack' },
              { value: '6+', label: 'AI Projects' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-text-muted text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div ref={btnRef} className="flex gap-4 justify-center lg:justify-start">
            <a href="/resume.pdf" download className="btn-primary relative z-20">
              Download Resume ⬇
            </a>
            <a href="#projects" className="btn-outline">
              View My Work →
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
