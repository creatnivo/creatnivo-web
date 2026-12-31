/** @type {import('tailwindcss').Config} */
// Tokens are explained in docs/brand-guidelines.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        // Light surfaces: a soft neutral that lets the logo's navy and teal sit cleanly
        paper: {
          DEFAULT: '#f2f1ed',
          deep: '#e5e4de',
          light: '#fafaf8',
        },
        // The logo's charcoal navy, plus its text tints
        ink: {
          DEFAULT: '#121f24',
          soft: '#34444a',
          muted: '#5d6a6f',
          faint: '#8d979b',
        },
        // The logo's teal. DEFAULT for marks and fills, `deep` for text on paper (AA),
        // `light` for text and marks on ink.
        brand: {
          DEFAULT: '#107879',
          deep: '#0b6061',
          light: '#3cb8b1',
        },
        line: {
          DEFAULT: 'rgba(18, 31, 36, 0.14)',
          strong: 'rgba(18, 31, 36, 0.28)',
          dark: 'rgba(242, 241, 237, 0.16)',
        },
        error: '#b42318',
        ok: '#1f6f43',
      },
      maxWidth: {
        page: '84rem',
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
        md: '4px',
        lg: '6px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
