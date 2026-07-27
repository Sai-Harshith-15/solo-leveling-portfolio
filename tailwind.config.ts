/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: { DEFAULT: '#06060b', surface: '#0c0c14', card: '#11111c', border: '#1c1c2e' },
        cyan: { DEFAULT: '#00d4ff', dim: '#0088aa', glow: 'rgba(0,212,255,0.25)' },
        ice: { DEFAULT: '#e0f0ff', muted: '#7080a0', faint: '#3a3a55' },
        amber: { DEFAULT: '#ff8c42', glow: 'rgba(255,140,66,0.2)' },
        shadow: {
          DEFAULT: '#7c3aed',
          light: '#a855f7',
          dark: '#4c1d95',
          glow: 'rgba(124,58,237,0.3)',
          beam: 'rgba(124,58,237,0.15)',
        },
        system: {
          bg: 'rgba(6,6,11,0.85)',
          border: '#00d4ff',
          text: '#00d4ff',
          alert: '#ff8c42',
        },
      },
      fontFamily: {
        display: ['"JetBrains Mono"', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'beam-pulse': 'beamPulse 4s ease-in-out infinite',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
        'scan-line': 'scanLine 2s ease-in-out infinite',
        'float-up': 'floatUp 0.6s ease-out forwards',
      },
      keyframes: {
        beamPulse: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
        borderGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(0,212,255,0.1)' },
          '50%': { boxShadow: '0 0 20px rgba(0,212,255,0.2)' },
        },
        scanLine: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '100% 0%' },
        },
        floatUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
