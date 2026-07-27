import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsBento() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.skill-card');
    if (!cards) return;
    gsap.from(cards, {
      opacity: 0,
      y: 40,
      scale: 0.9,
      stagger: 0.05,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section">
      <p className="text-cyan-accent text-sm font-medium mb-2 tracking-widest uppercase text-center">Technical Expertise</p>
      <h2 className="section-title text-center">
        <span className="gradient-text">Skills</span> in Orbit
      </h2>
      <p className="section-subtitle text-center mx-auto">
        My technology stack spans frontend, backend, AI integration, and DevOps. 
        Hover over each card to see the glow effect.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="skill-card bento-card flex flex-col items-center gap-2 text-center group cursor-default"
          >
            <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
              {skill.icon}
            </span>
            <span className="text-sm font-medium text-text-primary">{skill.name}</span>
            <span className="text-[10px] text-text-muted uppercase tracking-wider">{skill.category}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
