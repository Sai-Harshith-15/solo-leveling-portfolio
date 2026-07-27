// ─── STATS SECTION ───
// Skills displayed as RPG stat categories with proficiency bars
// Korean geometric borders, SystemWindow framing, ground-pound stagger animation

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { statCategories } from '../data/rpg-data';
import SystemWindow from './SystemWindow';

gsap.registerPlugin(ScrollTrigger);

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-card', {
        opacity: 0,
        y: 80,
        stagger: isMobile ? 0.08 : 0.12,
        duration: 0.7,
        ease: isMobile ? 'power2.out' : 'elastic.out(1, 0.5)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Animate proficiency bars after cards land
      gsap.from('.stat-bar-fill', {
        width: '0%',
        stagger: 0.05,
        duration: 0.8,
        delay: isMobile ? 0.2 : 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section id="stats" ref={sectionRef} className="section">
      {/* Dual-label heading */}
      <p className="section-label" aria-hidden="true">[ STATS ] / Technical Range</p>
      <h2 className="section-heading mb-16">
        <span className="sr-only">Skills and Technical Range</span>
        <span aria-hidden="true">Power Level<br />&amp; Capabilities</span>
      </h2>

      {/* Stat category cards — asymmetric grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCategories.map((cat) => (
          <div key={cat.statName} className="stat-card">
            <SystemWindow
              title={cat.statName.toUpperCase()}
              variant="default"
              ariaLabel={`${cat.realName}: proficiency ${cat.proficiency}%`}
            >
              {/* Category proficiency bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-1.5">
                  <span className="font-display text-[9px] text-ice-faint uppercase tracking-wider">
                    {cat.realName}
                  </span>
                  <span className="font-display text-[10px] text-cyan font-bold">{cat.proficiency}%</span>
                </div>
                <div className="h-1.5 w-full bg-void-card overflow-hidden rounded-sm">
                  <div
                    className="stat-bar-fill h-full rounded-sm"
                    style={{
                      width: `${cat.proficiency}%`,
                      background: 'linear-gradient(90deg, #4c1d95, #7c3aed, #00d4ff)',
                      boxShadow: '0 0 6px rgba(124,58,237,0.4)',
                    }}
                  />
                </div>
              </div>

              {/* Individual skills */}
              <div className="space-y-2.5 mt-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="font-body text-xs text-ice-muted">{skill.name}</span>
                      <span className="font-display text-[9px] text-ice-faint">{skill.proficiency}%</span>
                    </div>
                    <div className="h-1 w-full bg-void-card overflow-hidden rounded-sm">
                      <div
                        className="stat-bar-fill h-full rounded-sm"
                        style={{
                          width: `${skill.proficiency}%`,
                          background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
                          boxShadow: '0 0 4px rgba(168,85,247,0.3)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SystemWindow>
          </div>
        ))}
      </div>

      <div className="divider" />
    </section>
  );
}
