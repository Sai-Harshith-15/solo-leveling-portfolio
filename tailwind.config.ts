/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: { DEFAULT: '#06060b', surface: '#0c0c14', card: '#11111c', border: '#1c1c2e' },
        cyan: { DEFAULT: '#00e5ff', dim: '#0088aa', glow: 'rgba(0,229,255,0.25)' },
        ice: { DEFAULT: '#e0f0ff', muted: '#7080a0', faint: '#3a3a55' },
        amber: { DEFAULT: '#ff8c42', glow: 'rgba(255,140,66,0.2)' },
      },
      fontFamily: {
        display: ['"JetBrains Mono"', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
