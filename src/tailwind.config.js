/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#aa3bff',
          bg: 'rgba(170,59,255,0.10)',
          border: 'rgba(170,59,255,0.50)',
          dark: '#c084fc',
        },
      },
      fontFamily: {
        sans: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'Consolas', 'monospace'],
      },
      maxWidth: {
        a4: '794px',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.orphans-2': { orphans: '2' },
        '.widows-2': { widows: '2' },
        '.break-inside-avoid': { 'break-inside': 'avoid' },
        '.break-after-avoid': { 'break-after': 'avoid' },
        '.break-before-avoid': { 'break-before': 'avoid' },
        '.print-hidden': { '@media print': { display: 'none !important' } },
        '.print-only': {
          display: 'none',
          '@media print': { display: 'block' },
        },
      });
    },
  ],
};
