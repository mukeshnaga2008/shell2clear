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
        obsidian: '#070B12',
        midnight: '#0B1424',
        graphite: '#111D2B',
        elevated: '#162437',
        borderDark: '#1E324A',
        cyan: {
          glow: '#32E6FF',
          DEFAULT: '#00D6B0',
        },
        biotech: {
          DEFAULT: '#00D6B0',
          dark: '#008C73',
          light: '#4EECD0',
        },
        emerald: {
          neon: '#65FF9A',
          DEFAULT: '#10B981',
        },
        amber: {
          neon: '#FFBF69',
          DEFAULT: '#F59E0B',
        },
        critical: {
          DEFAULT: '#FF647C',
          dark: '#D93852',
        },
        textPrimary: '#F4F8FC',
        textSecondary: '#8DA3B8',
        textMuted: '#52667A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flow': 'flow 10s linear infinite',
      },
      keyframes: {
        flow: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
