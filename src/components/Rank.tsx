// ─── RANK SECTION ───
// Career experience displayed as rank advancement timeline
// Alternating slide-in animation with lock-on snap, cyan timeline line

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { rankHistory } from '../data/rpg-data';
import SystemWindow from './SystemWindow';
import RankBadge from './RankBadge';

gsap.registerPlugin(ScrollTrigger);

export default function Rank() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rank-item', {
        opacity: 0,
        x: (_i: number, el: Element) => {
          if (isMobile) return 0;
          return el.classList.contains('rank-right') ? 60 : -60;
        },
        y: isMobile ? 40 : 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Timeline line draw
      gsap.from('.rank-timeline', {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          scrub: 0.5,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section id="rank" ref={sectionRef} className="section">
      <p className="section-label" aria-hidden="true">[ RANK ] / Experience</p>
      <h2 className="section-heading mb-16">
        <span className="sr-only">Career Experience and Rank History</span>
        <span aria-hidden="true">Hunter Rank<br />Advancement</span>
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 lg:left-8 top-0 bottom-0 w-px bg-void-border overflow-hidden">
          <div
            className="rank-timeline w-full h-full"
            style={{
              background: 'linear-gradient(180deg, #00d4ff, #7c3aed)',
              boxShadow: '0 0 10px rgba(0,212,255,0.3)',
            }}
          />
        </div>

        <div className="space-y-16 pl-12 lg:pl-20">
          {rankHistory.map((adv, i) => {
            const isRight = adv.position === 'right' && !isMobile;

            return (
              <div
                key={i}
                className={`rank-item ${isRight ? 'rank-right' : ''} relative`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute -left-[2.15rem] lg:-left-[2.5rem] top-1 w-3 h-3 rounded-full"
                  style={{
                    background: adv.rank === 'S' ? '#ff8c42' : adv.rank === 'A' ? '#a855f7' : '#00d4ff',
                    boxShadow: '0 0 8px rgba(124,58,237,0.5)',
                  }}
                />

                <SystemWindow
                  title={`${adv.rank}-RANK: ${adv.title.toUpperCase()}`}
                  variant="default"
                  ariaLabel={`${adv.realTitle} at ${adv.guild}, ${adv.period}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-lg text-ice font-light">{adv.realTitle}</h3>
                      <p className="font-body text-sm text-shadow-light mt-0.5">{adv.guild}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <RankBadge size="sm" />
                      <span className="font-display text-xs text-ice-muted">{adv.period}</span>
                    </div>
                  </div>

                  {/* Rank feats */}
                  <ul className="space-y-2.5 mt-4">
                    {adv.feats.map((feat, j) => (
                      <li key={j} className="flex gap-3 text-sm">
                        <span className="text-cyan mt-1 flex-shrink-0">▸</span>
                        <div>
                          <span className="text-ice-muted">{feat.deed}</span>
                          {feat.metric && (
                            <span className="inline-block ml-2 font-display text-[10px] text-amber bg-amber/10 px-1.5 py-0.5 rounded">
                              {feat.metric}
                            </span>
                          )}
                          <span className="sr-only">{feat.realDeed}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </SystemWindow>
              </div>
            );
          })}
        </div>
      </div>

      <div className="divider" />
    </section>
  );
}
