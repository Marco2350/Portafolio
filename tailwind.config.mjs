/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // "paper" = surface scale (semantic: 50 = most elevated, higher = darker)
        paper: {
          DEFAULT: '#0A0A0E',   // body base
          50:      '#212129',   // most elevated (sub-cards, chips inside cards)
          100:     '#17171F',   // elevated cards (outer surfaces)
          200:     '#13131A',   // subtle elevation
          300:     '#0E0E15',   // just above body
          400:     '#070709',   // deeper than body
        },
        ink: {
          DEFAULT: '#F4F4F5',
          100:     '#27272A',
          200:     '#3F3F46',
          300:     '#52525B',
          400:     '#71717A',
          500:     '#A1A1AA',
          600:     '#D4D4D8',
          900:     '#F4F4F5',
        },
        line: {
          DEFAULT: 'rgba(244, 244, 245, 0.09)',  // default visible
          strong:  'rgba(244, 244, 245, 0.14)',  // stronger separation
          hover:   'rgba(244, 244, 245, 0.22)',  // hover state
        },
        accent: {
          DEFAULT: '#34D399',
          hover:   '#10B981',
          dim:     '#1E7A5A',
          soft:    'rgba(52, 211, 153, 0.10)',
        },
      },
      fontFamily: {
        display: ['"Geist"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        sans:    ['"Geist"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono:    ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-sm': ['clamp(2rem, 4vw, 2.75rem)',   { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display':    ['clamp(2.5rem, 6vw, 4rem)',    { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(3rem, 8vw, 5.5rem)',    { lineHeight: '1',    letterSpacing: '-0.045em' }],
      },
      transitionTimingFunction: {
        'out-strong':    'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      maxWidth: {
        prose:   '68ch',
        content: '64rem',
        narrow:  '42rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-scale': {
          '0%':   { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'subtle-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.5' },
        },
      },
      animation: {
        'fade-up':       'fade-up 0.7s cubic-bezier(0.23, 1, 0.32, 1) both',
        'fade-in-scale': 'fade-in-scale 0.7s cubic-bezier(0.23, 1, 0.32, 1) both',
        'subtle-pulse':  'subtle-pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
