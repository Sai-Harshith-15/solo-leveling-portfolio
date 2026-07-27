// ─── PARTY SECTION ───
// Contact form reframed as "Join the Party" quest
// SystemWindow(alert) variant for validation, scan-line field borders, quest-complete fanfare

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { partyInvite } from '../data/rpg-data';
import SystemWindow from './SystemWindow';

gsap.registerPlugin(ScrollTrigger);

export default function Party() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.party-field', {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="party" ref={sectionRef} className="section">
      <p className="section-label" aria-hidden="true">[ PARTY ] / Contact</p>
      <h2 className="section-heading mb-6">
        <span className="sr-only">{partyInvite.realHeading}</span>
        <span aria-hidden="true">{partyInvite.questPrompt}</span>
      </h2>
      <p className="body-text text-sm mb-12 text-ice-muted">
        {partyInvite.inviteMessage}
      </p>

      <div className="max-w-2xl">
        {sent ? (
          <SystemWindow
            title="QUEST ACCEPTED"
            variant="alert"
            ariaLabel="Message sent successfully"
          >
            <div className="py-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-amber text-2xl">◆</span>
                <h3 className="font-display text-lg text-amber">{partyInvite.successMessage.title}</h3>
              </div>
              <p className="body-text text-sm">{partyInvite.successMessage.body}</p>
            </div>
          </SystemWindow>
        ) : (
          <SystemWindow
            title="PARTY INVITE"
            variant="default"
            ariaLabel="Contact form — Join the Party"
          >
            <form onSubmit={handleSubmit} className="space-y-5 py-2">
              {/* Name field */}
              <div className="party-field">
                <label
                  htmlFor="party-name"
                  className="block font-display text-[10px] tracking-[0.12em] uppercase text-cyan mb-1.5"
                >
                  {partyInvite.formFields.name.label}
                </label>
                <input
                  id="party-name"
                  type="text"
                  placeholder={partyInvite.formFields.name.placeholder}
                  required
                  aria-required="true"
                  className="w-full bg-transparent border-b border-void-border py-2.5 font-body text-ice placeholder-ice-faint focus:outline-none focus:border-cyan transition-colors text-sm"
                />
              </div>

              {/* Email field */}
              <div className="party-field">
                <label
                  htmlFor="party-email"
                  className="block font-display text-[10px] tracking-[0.12em] uppercase text-cyan mb-1.5"
                >
                  {partyInvite.formFields.email.label}
                </label>
                <input
                  id="party-email"
                  type="email"
                  placeholder={partyInvite.formFields.email.placeholder}
                  required
                  aria-required="true"
                  className="w-full bg-transparent border-b border-void-border py-2.5 font-body text-ice placeholder-ice-faint focus:outline-none focus:border-cyan transition-colors text-sm"
                />
              </div>

              {/* Message field */}
              <div className="party-field">
                <label
                  htmlFor="party-message"
                  className="block font-display text-[10px] tracking-[0.12em] uppercase text-cyan mb-1.5"
                >
                  {partyInvite.formFields.message.label}
                </label>
                <textarea
                  id="party-message"
                  placeholder={partyInvite.formFields.message.placeholder}
                  required
                  rows={4}
                  aria-required="true"
                  className="w-full bg-transparent border-b border-void-border py-2.5 font-body text-ice placeholder-ice-faint focus:outline-none focus:border-cyan transition-colors resize-none text-sm"
                />
              </div>

              <div className="party-field pt-2">
                <button type="submit" className="btn-primary">
                  {partyInvite.submitLabel}
                </button>
              </div>
            </form>
          </SystemWindow>
        )}
      </div>
    </section>
  );
}
