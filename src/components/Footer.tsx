export default function Footer() {
  return (
    <footer className="border-t border-void-border py-10 px-8">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="font-display text-cyan text-lg font-bold">
          SH
        </a>
        <p className="font-body text-xs text-ice-faint">
          Built with React · GSAP · Three.js — {new Date().getFullYear()}
        </p>
        <a href="#home" className="font-display text-[10px] tracking-[0.15em] uppercase text-ice-faint hover:text-cyan transition-colors">
          ↑ Top
        </a>
      </div>
    </footer>
  );
}
