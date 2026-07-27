import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.exp-item');
    if (!items) return;
    gsap.from(items, {
      opacity: 0,
      x: -60,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    });
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section">
      <p className="text-cyan-accent text-sm font-medium mb-2 tracking-widest uppercase text-center">Career Path</p>
      <h2 className="section-title text-center">
        <span className="gradient-text">Work</span> Experience
      </h2>
      <p className="section-subtitle text-center mx-auto">
        2+ years delivering production-grade applications across Healthcare, Finance, and IoT domains.
      </p>

      <div className="max-w-3xl mx-auto space-y-8">
        {experience.map((exp, i) => (
          <div key={i} className="exp-item bento-card relative overflow-hidden">
            {/* Timeline dot */}
            <div className="absolute left-0 top-6 w-1 h-full bg-gradient-to-b from-purple-primary to-transparent hidden md:block" />
            
            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="md:w-48 flex-shrink-0">
                <p className="text-cyan-accent text-sm font-mono">{exp.period}</p>
                <p className="text-text-secondary text-sm">{exp.company}</p>
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold gradient-text mb-3">{exp.role}</h3>
                <ul className="space-y-2">
                  {exp.points.map((p, j) => (
                    <li key={j} className="text-text-secondary text-sm flex gap-2">
                      <span className="text-purple-primary mt-1 flex-shrink-0">▸</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
