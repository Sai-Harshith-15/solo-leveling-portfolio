export default function LightRay() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-[60vh] pointer-events-none z-10">
      {/* Main beam */}
      <div className="absolute inset-0 light-ray" />
      {/* Core beam (brighter) */}
      <div 
        className="absolute left-1/2 -translate-x-1/2 w-[1px] h-full"
        style={{
          background: 'linear-gradient(to bottom, rgba(168, 85, 247, 0.8) 0%, rgba(139, 92, 246, 0.4) 30%, rgba(0, 212, 255, 0.15) 60%, transparent 100%)',
          filter: 'blur(3px)',
        }}
      />
      {/* Glow dot at beam origin (top) */}
      <div 
        className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
        style={{
          background: 'radial-gradient(circle, #a78bfa, #6c2bd9, transparent)',
          boxShadow: '0 0 30px #8b5cf6, 0 0 60px #6c2bd9',
          animation: 'ray-flicker 4s ease-in-out infinite',
        }}
      />
    </div>
  );
}
