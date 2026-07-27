// ─── FOOTER ───
// RPG-themed footer with S-Rank badge echo

import RankBadge from './RankBadge';

export default function Footer() {
  return (
    <footer className="border-t border-void-border py-10 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <a href="#home" className="font-display text-cyan text-lg font-bold">
            SH
          </a>
          <RankBadge size="sm" />
        </div>
        <p className="font-body text-xs text-ice-faint">
          Built with React · GSAP · Three.js — {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Sai-Harshith-15"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-[10px] tracking-[0.15em] uppercase text-ice-faint hover:text-cyan transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/sai-harshith-vanga-a38014229"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-[10px] tracking-[0.15em] uppercase text-ice-faint hover:text-cyan transition-colors"
          >
            LinkedIn
          </a>
          <a href="#home" className="font-display text-[10px] tracking-[0.15em] uppercase text-ice-faint hover:text-cyan transition-colors">
            ↑ Top
          </a>
        </div>
      </div>
    </footer>
  );
}
