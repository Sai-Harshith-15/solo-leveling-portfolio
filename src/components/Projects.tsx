import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Wearable Health Platform',
    desc: 'IoT platform connecting Smart Ring, Watch & Body Fat Scale to a unified backend. 100K+ daily telemetry events, sub-500ms sync latency.',
    tags: ['Flutter', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    size: 'lg',
  },
  {
    title: '24/7 Clinic Management',
    desc: 'Role-based hospital platform automating full patient journey for 6 staff roles. Celery + RabbitMQ async workflows.',
    tags: ['Django', 'React', 'PostgreSQL', 'Celery', 'Azure'],
    size: 'md',
  },
  {
    title: 'RBI Loan Platform',
    desc: 'CIBIL-compliant digital loan marketplace across 30+ banks. Zero-trust Azure security, 45-point compliance.',
    tags: ['Django', 'React', 'Azure', 'PostgreSQL'],
    size: 'md',
  },
  {
    title: 'AI Agent Workflow System',
    desc: 'Multi-agent system with 6-layer RAG pipeline. CrewAI orchestration with LangSmith observability. 1,000+ documents processed.',
    tags: ['CrewAI', 'FastAPI', 'Pinecone', 'OpenAI'],
    size: 'sm',
  },
  {
    title: 'E-Commerce Platform',
    desc: 'Cross-platform app with 4-role architecture. Stripe payments, real-time tracking, deployed to Play Store & App Store.',
    tags: ['Flutter', 'Firebase', 'Stripe'],
    size: 'sm',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="section">
      <p className="section-label">Selected Work</p>
      <h2 className="section-heading mb-16">
        Projects<br />Worth Showing
      </h2>

      {/* Asymmetric bento grid — NOT equal cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
        {projects.map((project, i) => {
          const colSpan = project.size === 'lg' ? 'lg:col-span-2 lg:row-span-2' :
                         project.size === 'md' ? 'lg:col-span-2' : '';
          return (
            <div
              key={i}
              className={`project-card surface p-6 flex flex-col justify-between group cursor-default ${colSpan}`}
            >
              <div>
                <h3 className="font-display text-sm text-ice font-light mb-2 group-hover:text-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="font-body text-xs text-ice-muted leading-relaxed line-clamp-4">
                  {project.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="divider" />
    </section>
  );
}
