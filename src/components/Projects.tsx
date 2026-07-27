import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Full Stack', 'AI', 'Mobile'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.project-card');
    if (!cards) return;
    gsap.from(cards, {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });
  }, [filter]);

  return (
    <section id="projects" ref={sectionRef} className="section">
      <p className="text-cyan-accent text-sm font-medium mb-2 tracking-widest uppercase text-center">Featured Work</p>
      <h2 className="section-title text-center">
        My <span className="gradient-text">Projects</span>
      </h2>
      <p className="section-subtitle text-center mx-auto">
        Production-grade applications built with modern tech stacks, deployed to Play Store, App Store, and Azure cloud.
      </p>

      {/* Filters */}
      <div className="flex gap-3 justify-center mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat
                ? 'bg-purple-primary text-white glow-purple'
                : 'text-text-secondary hover:text-text-primary border border-border-card hover:border-purple-primary/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, i) => (
          <div key={i} className="project-card bento-card group flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold gradient-text group-hover:glow-text transition-all">
                {project.title}
              </h3>
              <a href={project.link} className="text-text-muted hover:text-cyan-accent transition-colors">
                <FiExternalLink />
              </a>
            </div>
            <p className="text-text-secondary text-sm mb-4 flex-1">{project.desc}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full bg-purple-dark/50 text-purple-light border border-purple-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
