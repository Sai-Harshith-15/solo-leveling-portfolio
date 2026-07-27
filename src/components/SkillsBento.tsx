import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'Python', 'Dart', 'Java', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Flutter'],
  },
  {
    label: 'Backend',
    items: ['FastAPI', 'Django', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    label: 'AI & Agents',
    items: ['LangChain', 'CrewAI', 'RAG', 'OpenAI', 'Pinecone'],
  },
  {
    label: 'Infrastructure',
    items: ['Docker', 'AWS', 'Kubernetes', 'GitHub Actions', 'Azure'],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-group', {
        opacity: 0,
        y: 40,
        stagger: 0.12,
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
    <section id="skills" ref={sectionRef} className="section">
      <p className="section-label">Technical Range</p>
      <h2 className="section-heading mb-16">
        Stack<br />&amp; Capabilities
      </h2>

      {/* Asymmetric groups — NOT a uniform grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12">
        {skillGroups.map((group) => (
          <div key={group.label} className="skill-group">
            <h3 className="font-display text-xs tracking-[0.15em] uppercase text-cyan mb-4">
              {group.label}
            </h3>
            <ul className="space-y-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="font-body text-ice-muted hover:text-ice transition-colors cursor-default text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="divider" />
    </section>
  );
}
