import { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-extrabold gradient-text">
          SH<span className="text-text-primary">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium"
            >
              {l.name}
            </a>
          ))}
          <a href="/resume.pdf" download className="btn-primary text-sm px-5 py-2.5">
            Download Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-text-primary text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-border-card mt-3 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="text-text-secondary hover:text-text-primary"
               onClick={() => setMobileOpen(false)}>
              {l.name}
            </a>
          ))}
          <a href="/resume.pdf" download className="btn-primary text-center text-sm py-2.5">
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}
