// ─── QUESTS SECTION ───
// Projects displayed as dungeon quests with SystemWindow wrappers
// Bento grid with radial stagger animation and quest-difficulty framing

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { questLog } from '../data/rpg-data';
import SystemWindow from './SystemWindow';

gsap.registerPlugin(ScrollTrigger);

export default function Quests() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.quest-card', {
        opacity: 0,
        y: 60,
        scale: 0.92,
        stagger: isMobile ? 0.08 : 0.12,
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
  }, [isMobile]);

  const difficultyColor = (d: string) => {
    switch (d) {
      case 'S': return 'text-amber';
      case 'A': return 'text-shadow-light';
      case 'B': return 'text-cyan';
      default: return 'text-ice-muted';
    }
  };

  return (
    <section id="quests" ref={sectionRef} className="section">
      <p className="section-label" aria-hidden="true">[ QUESTS ] / Selected Work</p>
      <h2 className="section-heading mb-16">
        <span className="sr-only">Projects and Selected Work</span>
        <span aria-hidden="true">Dungeon<br />Clears</span>
      </h2>

      {/* Bento grid — asymmetric */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[220px]">
        {questLog.map((quest) => {
          const colSpan =
            quest.size === 'lg' ? 'lg:col-span-2 lg:row-span-2' :
            quest.size === 'md' ? 'lg:col-span-2' : '';

          return (
            <div key={quest.questName} className={`quest-card ${colSpan}`}>
              <SystemWindow
                title={`${quest.difficulty}-RANK QUEST`}
                variant="quest"
                ariaLabel={`${quest.realTitle}: ${quest.difficulty} rank quest`}
                className="h-full"
              >
                <div className="flex flex-col h-full">
                  {/* Quest header */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display text-sm text-ice font-light group-hover:text-cyan transition-colors">
                      {quest.questName}
                    </h3>
                    <span className={`font-display text-xs font-bold ${difficultyColor(quest.difficulty)}`}>
                      {quest.difficulty}
                    </span>
                  </div>

                  {/* Real title (sr-only) */}
                  <p className="sr-only">{quest.realTitle}</p>

                  {/* Quest description */}
                  <p className="font-body text-xs text-ice-muted leading-relaxed line-clamp-4 mb-auto">
                    {quest.questDescription}
                  </p>

                  {/* Real description (sr-only) */}
                  <p className="sr-only">{quest.realDescription}</p>

                  {/* Tags / Runes */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {quest.runes.map((rune) => (
                      <span key={rune} className="tag">
                        {rune}
                      </span>
                    ))}
                  </div>

                  {/* Cleared date */}
                  {quest.clearedAt && (
                    <p className="font-display text-[9px] text-ice-faint mt-2 uppercase tracking-wider">
                      Cleared: {quest.clearedAt}
                    </p>
                  )}
                </div>
              </SystemWindow>
            </div>
          );
        })}
      </div>

      <div className="divider" />
    </section>
  );
}
