/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          dark: '#1e1b4b',
        },
        zentra: {
          bg: '#f0eeff',
          sidebar: '#ffffff',
          card: '#ffffff',
          primary: '#635bff',
          primaryHover: '#5249e0',
          accent: '#7c3aed',
          textMain: '#1e1b4b',
          textMuted: '#6b7280',
          pillBg: '#f3e8ff',
          pillText: '#7e22ce',
          greenPillBg: '#dcfce7',
          greenPillText: '#15803d',
          orangePillBg: '#ffedd5',
          orangePillText: '#c2410c',
          redPillBg: '#fee2e2',
          redPillText: '#b91c1c',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'zentra': '0 10px 30px -5px rgba(99, 91, 255, 0.08)',
        'zentra-hover': '0 20px 35px -5px rgba(99, 91, 255, 0.15)',
      }
    },
  },
  plugins: [],
}
