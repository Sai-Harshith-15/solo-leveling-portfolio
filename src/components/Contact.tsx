import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="section">
      <p className="text-cyan-accent text-sm font-medium mb-2 tracking-widest uppercase text-center">Get In Touch</p>
      <h2 className="section-title text-center">
        Let's <span className="gradient-text">Connect</span>
      </h2>
      <p className="section-subtitle text-center mx-auto">
        Open to freelance, full-time, and collaboration opportunities. Let's build something amazing together.
      </p>

      <div className="max-w-2xl mx-auto">
        <div className="bento-card">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold gradient-text mb-2">Message Sent!</h3>
              <p className="text-text-secondary">I'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full bg-bg-deep border border-border-card rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:outline-none focus:border-purple-primary transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-bg-deep border border-border-card rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:outline-none focus:border-purple-primary transition-colors"
                />
              </div>
              <textarea
                placeholder="Your Message"
                required
                rows={5}
                className="w-full bg-bg-deep border border-border-card rounded-xl px-4 py-3 text-text-primary placeholder-text-muted focus:outline-none focus:border-purple-primary transition-colors resize-none"
              />
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <FiSend /> Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <a href="mailto:saiharshith.vanga15@gmail.com" className="bento-card flex items-center gap-3 hover:border-purple-primary transition-colors">
            <FiMail className="text-purple-glow text-xl" />
            <span className="text-text-secondary text-sm">saiharshith.vanga15@gmail.com</span>
          </a>
          <div className="bento-card flex items-center gap-3">
            <FiMapPin className="text-purple-glow text-xl" />
            <span className="text-text-secondary text-sm">Hyderabad, India | Remote</span>
          </div>
        </div>

        {/* Social */}
        <div className="flex justify-center gap-6 mt-8">
          <a href="https://linkedin.com/in/sai-harshith-vanga-a38014229" target="_blank" 
             className="text-text-muted hover:text-purple-glow text-2xl transition-colors">
            <FaLinkedin />
          </a>
          <a href="https://github.com/Sai-Harshith-15" target="_blank"
             className="text-text-muted hover:text-purple-glow text-2xl transition-colors">
            <FaGithub />
          </a>
        </div>
      </div>
    </section>
  );
}
