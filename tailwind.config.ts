import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0f14',
        card: '#11161d',
        ink: '#e6eef6',
        mute: '#9fb0c3',
        brand: {
          500: '#5de4c7',
          600: '#43d3b4',
          700: '#2fb79a'
        }
      }
    },
  },
  plugins: [],
} satisfies Config