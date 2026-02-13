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
        slate: {
          850: '#1e293b', // Custom depth
          900: '#0f172a', // Main background
        },
        primary: {
          DEFAULT: '#6366F1', // Indigo
          neon: '#818cf8',
        },
        accent: {
          DEFAULT: '#14B8A6', // Teal
          neon: '#2dd4bf',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'premium': '0 20px 50px rgba(0, 0, 0, 0.1)',
        'glow-indigo': '0 0 40px rgba(99, 102, 241, 0.2)',
        'glow-sm': '0 0 15px rgba(99, 102, 241, 0.3)',
        'card-hover': '0 20px 40px -15px rgba(99, 102, 241, 0.2)',
        'card-hover-dark': '0 20px 40px -15px rgba(45, 212, 191, 0.1)',
      }
    },
  },
  plugins: [],
}
