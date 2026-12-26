/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F7F5F1',
        panel: '#FFFFFF',
        'panel-border': '#E5E1D8',
        text: '#14140F',
        muted: '#6B6A62',
        cyan: '#0C7A6E',
        amber: '#A5691A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        pulse: 'pulse 2s ease-out infinite',
      },
      keyframes: {
        blink: {
          '50%': { opacity: '0' },
        },
        pulse: {
          '0%': { transform: 'scale(0.6)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      maxWidth: {
        content: '880px',
      },
    },
  },
  plugins: [],
}
