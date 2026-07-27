// ─── PROFILE SECTION ───
// About section reframed as Hunter character lore
// Split-text word stagger, typewriter heading, SystemWindow framing

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hunterLore } from '../data/rpg-data';
import SystemWindow from './SystemWindow';

gsap.registerPlugin(ScrollTrigger);

export default function Profile() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text by word for stagger animation
      const textBlocks = document.querySelectorAll('.profile-text');
      textBlocks.forEach((block) => {
        const words = (block.textContent || '').split(' ');
        block.innerHTML = '';
        words.forEach((word) => {
          const span = document.createElement('span');
          span.textContent = word;
          span.style.display = 'inline-block';
          span.style.marginRight = '0.3em';
          span.className = 'profile-word';
          block.appendChild(span);
        });
      });

      gsap.from('.profile-word', {
        opacity: 0,
        y: 10,
        stagger: 0.03,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      // Heading fade
      gsap.from('.profile-heading', {
        opacity: 0,
        x: -30,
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
    <section id="profile" ref={sectionRef} className="section">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16">
        {/* Left: Heading + SystemWindow framing */}
        <div className="profile-heading">
          <p className="section-label" aria-hidden="true">[ PROFILE ] / About</p>
          <h2 className="section-heading mb-8">
            <span className="sr-only">About Sai Harshith Vanga</span>
            <span aria-hidden="true">Hunter<br />Lore</span>
          </h2>

          <SystemWindow title="HUNTER PROFILE" variant="default" ariaLabel="Hunter profile summary">
            {/* Origin */}
            <div className="mb-4">
              <h3 className="font-display text-[10px] tracking-[0.15em] uppercase text-cyan mb-2">Origin</h3>
              <p className="profile-text body-text text-sm">
                <span className="sr-only">{hunterLore.realBio}</span>
                <span aria-hidden="true">{hunterLore.origin}</span>
              </p>
            </div>

            {/* Specializations */}
            <div className="mb-4">
              <h3 className="font-display text-[10px] tracking-[0.15em] uppercase text-cyan mb-2">Specializations</h3>
              <ul className="space-y-1.5">
                {hunterLore.specializations.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-sm text-ice-muted">
                    <span className="w-1 h-1 rounded-full bg-shadow-light flex-shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Current quest */}
            <div>
              <h3 className="font-display text-[10px] tracking-[0.15em] uppercase text-cyan mb-2">Current Quest</h3>
              <p className="text-sm text-amber">{hunterLore.currentQuest}</p>
            </div>

            {/* Trait */}
            <div className="mt-4 pt-4 border-t border-cyan/10">
              <p className="text-xs text-ice-muted italic">"{hunterLore.trait}"</p>
            </div>
          </SystemWindow>
        </div>

        {/* Right: Extended bio */}
        <div className="profile-text space-y-4 flex flex-col justify-center">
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

          {/* Social links */}
          <div className="flex gap-6 mt-8">
            <a
              href="https://linkedin.com/in/sai-harshith-vanga-a38014229"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Sai-Harshith-15"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors"
            >
              GitHub
            </a>
            <a
              href="mailto:saiharshith.vanga15@gmail.com"
              className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
