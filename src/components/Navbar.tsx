// ─── NAVBAR ───
// RPG-themed navigation with S-Rank badge
// Desktop: RPG labels (Stats, Quests, Rank, Profile, Party) + RankBadge
// Mobile: hamburger → System UI panel

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { List, X } from '@phosphor-icons/react';
import { navLinks } from '../data/rpg-data';
import RankBadge from './RankBadge';

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  let lastScroll = 0;

  useEffect(() => {
    const onScroll = () => {
      const now = window.scrollY;
      setVisible(now < 100 || now < lastScroll);
      lastScroll = now;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on nav click
  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-void-surface focus:text-cyan focus:px-4 focus:py-2 focus:border focus:border-cyan"
      >
        Skip to main content
      </a>

      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            exit={{ y: -80 }}
            className="fixed top-0 inset-x-0 z-50"
            aria-label="Main navigation"
          >
            <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
              {/* Logo + Rank */}
              <div className="flex items-center gap-3">
                <a
                  href="#home"
                  className="font-display text-cyan text-xl font-bold tracking-tighter hover:text-ice transition-colors"
                  aria-label="Home"
                >
                  SH
                </a>
                <RankBadge size="sm" />
              </div>

              {/* Desktop nav */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(l.href); }}
                    className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors relative group"
                  >
                    <span aria-hidden="true">{l.rpgLabel}</span>
                    <span className="sr-only">{l.realLabel}</span>
                  </a>
                ))}
                <a href="/resume.pdf" download className="btn-primary text-[0.6875rem] px-4 py-2">
                  Resume ↓
                </a>
              </div>

              {/* Mobile hamburger */}
              <button
                className="md:hidden text-ice-muted hover:text-cyan transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile menu panel — System UI style */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
            style={{ background: 'rgba(6,6,11,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(l.href); }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="font-display text-2xl tracking-[0.15em] uppercase text-ice hover:text-cyan transition-colors"
                >
                  <span aria-hidden="true">{l.rpgLabel}</span>
                  <span className="sr-only">{l.realLabel}</span>
                </motion.a>
              ))}
              <motion.a
                href="/resume.pdf"
                download
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="btn-primary mt-4"
              >
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
