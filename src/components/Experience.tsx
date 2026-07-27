import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const roles = [
  {
    period: '2024 — Now',
    company: 'Viprata Software',
    title: 'Full Stack AI Developer',
    description: [
      'Architected and shipped 6+ AI-powered production applications across Healthcare, Finance, and IoT domains.',
      'Built multi-agent workflows with LangChain and CrewAI — automated document processing, cutting manual analysis time by 60%.',
      'Engineered BLE IoT pipeline ingesting 100,000+ daily telemetry events from 3 wearable device categories.',
      'Containerized production stacks with Docker, Nginx, Azure — zero-downtime CI/CD with automated rollback.',
    ],
  },
  {
    period: '2024 (6 mo)',
    company: 'Monosage',
    title: 'Flutter Developer Intern',
    description: [
      'Built and launched 2 complete production apps (E-Commerce & Employee Training) to Play Store and App Store within 6 months.',
      'Delivered real-time group chat and live video conferencing powering 200+ active users in production.',
      'Reduced app crash rate by 30% through structured QA handoffs and Flutter package research across 4 release cycles.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-row', {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section">
      <p className="section-label">Experience</p>
      <h2 className="section-heading mb-16">
        Where I've<br />Been Building
      </h2>

      <div className="space-y-16">
        {roles.map((role, i) => (
          <div key={i} className="exp-row grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 lg:gap-16">
            {/* Left: Period + Company */}
            <div>
              <p className="font-display text-xs tracking-[0.12em] uppercase text-cyan mb-2">
                {role.period}
              </p>
              <p className="font-body text-sm text-ice-faint">{role.company}</p>
            </div>

            {/* Right: Title + Description */}
            <div>
              <h3 className="font-display text-xl text-ice font-light mb-6">{role.title}</h3>
              <ul className="space-y-3">
                {role.description.map((d, j) => (
                  <li key={j} className="body-text text-sm flex gap-3">
                    <span className="text-cyan mt-1.5 flex-shrink-0">—</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="divider" />
    </section>
  );
}
