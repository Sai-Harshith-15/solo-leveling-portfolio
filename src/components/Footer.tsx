export default function Footer() {
  return (
    <footer className="border-t border-border-card py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="text-xl font-extrabold gradient-text">
          SH<span className="text-text-primary">.</span>
        </a>
        <p className="text-text-muted text-sm">
          © {new Date().getFullYear()} Sai Harshith Vanga. Built with React + GSAP + Three.js
        </p>
        <a href="#home" className="text-text-muted hover:text-cyan-accent text-sm transition-colors">
          ↑ Back to Top
        </a>
      </div>
    </footer>
  );
}
