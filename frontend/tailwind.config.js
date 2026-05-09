/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAF8F5',
        surface: '#FFFFFF',
        accent: {
          DEFAULT: '#9B8EA8',
          hover: '#8A7D96',
          light: '#E8E3EC',
        },
        text: {
          DEFAULT: '#2D2A32',
          secondary: '#6B6572',
        },
        mood: {
          seed: '#7CB342',
          neutral: '#9E9E9E',
          calm: '#5C6BC0',
          happy: '#FFC107',
          joyful: '#FF7043',
        },
        border: '#E8E3EC',
      },
      fontFamily: {
        heading: ['Crimson Pro', 'serif'],
        body: ['Nunito', 'sans-serif'],
        mono: ['Inter', 'monospace'],
      },
      animation: {
        'breathe': 'breathe 4s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'confetti': 'confetti 1s ease-out forwards',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(155, 142, 168, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(155, 142, 168, 0.6)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}