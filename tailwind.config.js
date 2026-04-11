/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        surface: '#12121a',
        surface2: '#1a1a26',
        accent: '#00e5a0',
        accent2: '#00b8d4',
        accent3: '#7c4dff',
        text: '#e8e8ed',
        'text-muted': '#8888a0',
        'text-dim': '#55556a',
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        serif: ['"DM Serif Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
