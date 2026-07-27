import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-image', { opacity: 0, scale: 1.05, duration: 1.4, ease: 'power3.out' });
      gsap.from('.hero-line', { opacity: 0, x: -20, duration: 0.8, delay: 0.4 });
      gsap.from('.hero-name', { opacity: 0, y: 30, duration: 0.8, delay: 0.6 });
      gsap.from('.hero-role', { opacity: 0, y: 20, duration: 0.8, delay: 0.75 });
      gsap.from('.hero-text', { opacity: 0, y: 20, duration: 0.8, delay: 0.9 });
      gsap.from('.hero-actions', { opacity: 0, y: 20, duration: 0.8, delay: 1.1 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '6rem' }}
    >
      <div className="w-full max-w-[1400px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">
        {/* Left: Text — left aligned, stacked */}
        <div className="flex flex-col justify-center py-16 lg:py-0 lg:pr-16">
          <div className="hero-line w-12 h-px bg-cyan mb-8" />

          <p className="section-label hero-line">Full Stack AI Developer</p>

          <h1 className="hero-name font-display font-light text-[clamp(2.5rem,8vw,6rem)] leading-[0.95] tracking-[-0.04em] text-ice mb-6">
            Sai
            <br />
            Harshith
            <br />
            <span className="text-cyan">Vanga</span>
          </h1>

          <p className="hero-text body-text mb-10">
            I build production AI systems — agentic workflows, RAG pipelines, and full-stack
            applications. Currently shipping at Viprata Software. Open to freelance &amp; full-time.
          </p>

          <div className="hero-actions flex flex-wrap gap-4">
            <a href="/resume.pdf" download className="btn-primary">
              Download Resume
            </a>
            <a href="#projects" className="btn-ghost">
              View Work →
            </a>
          </div>

          {/* Stats — subtle, not hero-centric */}
          <div className="hero-actions mt-16 flex gap-12">
            {[
              { value: '2+', label: 'Years building' },
              { value: '6+', label: 'AI projects shipped' },
              { value: '15+', label: 'Technologies' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl text-ice font-light">{s.value}</div>
                <div className="text-ice-faint text-xs mt-1 font-body">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image — bleeds edge, no frame */}
        <div className="hero-image relative lg:w-[420px] lg:h-[560px] w-full h-[50vh] overflow-hidden">
          <img
            src="/images/sai-solo-leveling.jpg"
            alt="Sai Harshith Vanga"
            className="w-full h-full object-cover"
            style={{ filter: 'contrast(1.1) brightness(0.9)' }}
          />
          {/* Cyan edge glow — one side only */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(0,229,255,0.08) 0%, transparent 60%)',
            }}
          />
          {/* Subtle overlay gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to left, transparent 0%, rgba(6,6,11,0.7) 100%)',
            }}
          />
        </div>
      </div>

      {/* Scroll hint — subtle */}
      <div className="absolute bottom-10 left-8 opacity-30 hero-actions">
        <div className="w-5 h-8 border border-ice-faint rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-ice-faint rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
