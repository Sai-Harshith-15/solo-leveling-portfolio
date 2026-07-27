import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-block', {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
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
    <section id="about" ref={sectionRef} className="section">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16">
        {/* Left */}
        <div className="about-block">
          <p className="section-label">About</p>
          <h2 className="section-heading">
            Full Stack<br />+ AI Native
          </h2>
        </div>

        {/* Right — stacked text, editorial */}
        <div className="about-block space-y-4">
          <p className="body-text">
            I sit at the intersection of traditional full-stack engineering and agentic AI. 
            I build systems where LLMs don't just answer prompts — they orchestrate workflows, 
            query databases, and make decisions.
          </p>
          <p className="body-text">
            My stack spans Flutter mobile apps, FastAPI backends handling 100K+ daily events, 
            and multi-agent CrewAI pipelines that cut manual analysis time by 60%.
          </p>
          <p className="body-text">
            Currently based in Hyderabad, India. Open to remote and relocation opportunities worldwide.
          </p>

          <div className="flex gap-6 mt-8">
            <a href="https://linkedin.com/in/sai-harshith-vanga-a38014229" target="_blank"
               className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com/Sai-Harshith-15" target="_blank"
               className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors">
              GitHub
            </a>
            <a href="mailto:saiharshith.vanga15@gmail.com"
               className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors">
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
