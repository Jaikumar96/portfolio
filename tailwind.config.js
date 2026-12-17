/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Neubrutalism High-Saturation Pop Palette
        neo: {
          yellow: '#FFE600',
          cyan: '#00E5FF',
          pink: '#FF2A85',
          lime: '#A3E635',
          orange: '#FF9F1C',
          purple: '#A855F7',
          blue: '#3B82F6',
          bg: '#FFFDF5',
          'dark-bg': '#0F0F14',
          card: '#FFFFFF',
          'dark-card': '#181822',
        },
        mocha: {
          50: '#f9f7f4',
          100: '#f3ede4',
          200: '#e8dac9',
          300: '#d9c0a3',
          400: '#c8a179',
          500: '#b88b5d',
          600: '#a37448',
          700: '#8a5e3c',
          800: '#714e35',
          900: '#5d412d',
        },
        dark: {
          bg: '#0F0F14',
          card: '#181822',
          border: '#333344',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neo-sm': '3px 3px 0px #000000',
        'neo': '5px 5px 0px #000000',
        'neo-lg': '8px 8px 0px #000000',
        'neo-dark': '5px 5px 0px #FFE600',
        'neo-dark-lg': '8px 8px 0px #00E5FF',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(-3deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
