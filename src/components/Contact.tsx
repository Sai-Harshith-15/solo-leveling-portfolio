import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-block', {
        opacity: 0,
        y: 40,
        duration: 0.8,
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
    <section id="contact" ref={sectionRef} className="section">
      <p className="section-label">Contact</p>
      <h2 className="section-heading mb-16">
        Let's<br />Work Together
      </h2>

      <div className="contact-block max-w-2xl">
        {sent ? (
          <div className="surface p-10">
            <p className="font-display text-cyan text-lg">Message sent.</p>
            <p className="body-text mt-2">I'll respond within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Name"
                required
                className="w-full bg-transparent border-b border-void-border py-3 font-body text-ice placeholder-ice-faint focus:outline-none focus:border-cyan transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                required
                className="w-full bg-transparent border-b border-void-border py-3 font-body text-ice placeholder-ice-faint focus:outline-none focus:border-cyan transition-colors"
              />
            </div>
            <textarea
              placeholder="Tell me about your project..."
              required
              rows={4}
              className="w-full bg-transparent border-b border-void-border py-3 font-body text-ice placeholder-ice-faint focus:outline-none focus:border-cyan transition-colors resize-none"
            />
            <button type="submit" className="btn-primary mt-4">
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
