/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Outfit'", 'system-ui', 'sans-serif'],
        display: ["'Syne'", 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: '#080810',
        surface: '#0e0e1a',
        card: '#13131f',
        cyan: '#63b3ed',
        violet: '#a78bfa',
        success: '#34d399',
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'pulse-orb': 'pulseOrb 6s ease-in-out infinite',
        blink: 'blink 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseOrb: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.1)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
}