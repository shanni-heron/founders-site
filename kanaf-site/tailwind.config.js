/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#faf5ec',
        ink: '#1f1e1c',
        'ink-soft': '#3a3833',
        lime: '#d9bbf7', // was lime green; site is now purple-only
        leaf: '#8f5fe0',
        lilac: '#d9bbf7',
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
