/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#faf5ec',
        ink: '#1f1e1c',
        'ink-soft': '#3a3833',
        lime: '#ffa8d4', // pink highlight (was lime green)
        leaf: '#7c4ddd',
        lilac: '#c7a6ff',
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
