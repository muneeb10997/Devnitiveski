import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium dark theme palette
        navy: {
          50: '#e6eeff',
          100: '#b3ccff',
          200: '#80aaff',
          300: '#4d88ff',
          400: '#1a66ff',
          500: '#0047e6',
          600: '#0038b3',
          700: '#002980',
          800: '#001a4d',
          900: '#000d26', // Deep midnight navy
          950: '#000814', // Ultra dark background
        },
        electric: {
          50: '#e6f9ff',
          100: '#b3edff',
          200: '#80e1ff',
          300: '#4dd5ff',
          400: '#1ac9ff',
          500: '#00b8e6', // Electric cyan
          600: '#0095b8',
          700: '#00728a',
          800: '#004f5c',
          900: '#002c2e',
        },
        violet: {
          50: '#f5e6ff',
          100: '#e0b3ff',
          200: '#cb80ff',
          300: '#b64dff',
          400: '#a11aff',
          500: '#8b00e6', // Vibrant violet
          600: '#7000b8',
          700: '#55008a',
          800: '#3a005c',
          900: '#1f002e',
        },
        // Glassmorphism support
        glass: {
          light: 'rgba(255, 255, 255, 0.1)',
          medium: 'rgba(255, 255, 255, 0.05)',
          dark: 'rgba(0, 8, 20, 0.6)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-electric': 'linear-gradient(135deg, #00b8e6 0%, #8b00e6 100%)',
        'gradient-mesh': 'radial-gradient(at 40% 20%, rgba(0, 184, 230, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139, 0, 230, 0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(0, 184, 230, 0.2) 0px, transparent 50%)',
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(0, 184, 230, 0.3)',
        'glow': '0 0 20px rgba(0, 184, 230, 0.5)',
        'glow-lg': '0 0 40px rgba(0, 184, 230, 0.6)',
        'glow-violet': '0 0 20px rgba(139, 0, 230, 0.5)',
        'glass': '0 8px 32px 0 rgba(0, 8, 20, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'gradient': 'gradient 8s linear infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
