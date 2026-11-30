/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: 'rgb(var(--bg) / <alpha-value>)',
        ink: 'rgb(var(--fg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        // Theme-aware: darkened in light mode so labels stay readable on cream.
        lime: 'rgb(var(--accent) / <alpha-value>)',
        coral: 'rgb(var(--coral) / <alpha-value>)',
        // Fixed bright fills, always paired with dark text.
        'lime-bright': '#C6FF3D',
        'coral-bright': '#FF6B4A',
        paper: '#F3F1EA',
        void: '#0A0A0F',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Clash Display', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '2.5xl': '1.75rem',
      },
      letterSpacing: {
        tightest: '-0.055em',
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(198,255,61,0.45)',
        coral: '0 0 50px -12px rgba(255,107,74,0.45)',
        card: '0 24px 80px -32px rgba(0,0,0,0.7)',
      },
      maxWidth: {
        shell: '1240px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      // All 101 steps so arbitrary-looking alpha modifiers (bg-lime/8 etc.) compile.
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]),
      ),
    },
  },
  plugins: [],
}
