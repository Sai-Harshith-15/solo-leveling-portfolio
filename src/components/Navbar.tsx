import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const links = [
  { name: 'Work', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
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

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          exit={{ y: -80 }}
          className="fixed top-0 inset-x-0 z-50"
        >
          <div className="max-w-[1400px] mx-auto px-8 py-6 flex items-center justify-between">
            <a href="#home" className="font-display text-cyan text-xl font-bold tracking-tighter">
              SH
            </a>
            <div className="hidden md:flex items-center gap-8">
              {links.map((l) => (
                <a
                  key={l.name}
                  href={l.href}
                  className="font-display text-xs tracking-widest uppercase text-ice-muted hover:text-cyan transition-colors"
                >
                  {l.name}
                </a>
              ))}
              <a href="/resume.pdf" download className="btn-primary text-[0.6875rem] px-4 py-2">
                Resume ↓
              </a>
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
