import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCode, FiCpu, FiZap, FiTarget } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  { icon: <FiCpu />, title: 'AI Integration', desc: 'Expert in CrewAI, RAG systems, and LLM integration with production-grade agentic workflows.' },
  { icon: <FiCode />, title: 'Full Stack Dev', desc: '2+ years building scalable apps with React, Python, FastAPI, Django, and modern frameworks.' },
  { icon: <FiZap />, title: 'Fast Learner', desc: 'Rapidly adopting emerging tech: LangChain, LangGraph, Vector DBs, and agentic AI patterns.' },
  { icon: <FiTarget />, title: 'Problem Solver', desc: 'End-to-end ownership from IoT BLE firmware to Azure cloud deployments with CI/CD.' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.about-card');
    if (!cards) return;
    gsap.from(cards, {
      opacity: 0,
      y: 30,
      stagger: 0.15,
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
    <section id="about" ref={sectionRef} className="section">
      <p className="text-cyan-accent text-sm font-medium mb-2 tracking-widest uppercase text-center">About Me</p>
      <h2 className="section-title text-center">
        <span className="gradient-text">Passionate</span> Developer
      </h2>
      <p className="section-subtitle text-center mx-auto">
        Positioned at the intersection of Full Stack Development and AI Integration, 
        I bring a unique combination of traditional software engineering and cutting-edge AI capabilities.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {highlights.map((h, i) => (
          <div key={i} className="about-card bento-card text-center group">
            <div className="text-3xl text-purple-glow mb-4 flex justify-center group-hover:scale-110 transition-transform">
              {h.icon}
            </div>
            <h3 className="font-bold text-text-primary mb-2">{h.title}</h3>
            <p className="text-text-secondary text-sm">{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
