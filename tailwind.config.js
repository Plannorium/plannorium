/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ink-black': { light: '#0C0C0C', dark: '#000000' },
        'porcelain-white': { light: '#FFFFFF', dark: '#F4F4F4' },
        'silk-gray': { light: '#F7F7F8', dark: '#1A1A1C' },
        'plannorium-gold': { light: '#C8A86B', dark: '#D4BB79' },
        'royal-blue': { light: '#2A4FFF', dark: '#4F6AFF' },
        'soft-teal': '#B7E3E4',
        'muted-purple': '#A9A3FF',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
      boxShadow: {
        'soft': '0 5px 20px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'md': '12px',
      },
      spacing: {
        'gutter': '32px',
        'mobile-gutter': '16px',
        'outer-padding': '120px',
        'mobile-padding': '24px',
      },
    },
    fontFamily: {
      primary: ['Inter', 'sans-serif'],
      secondary: ['Sora', 'sans-serif'],
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};