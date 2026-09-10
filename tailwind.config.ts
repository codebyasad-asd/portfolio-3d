import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Modern Professional Palette
        primary: '#0A0E27',        // Deep Navy (not too dark)
        secondary: '#1A1F3A',      // Soft Dark Blue
        accent: {
          blue: '#4F46E5',         // Vibrant Indigo
          purple: '#7C3AED',       // Modern Purple
          cyan: '#06B6D4',         // Fresh Cyan
        },
        gold: '#FBBF24',           // Warm Gold
        success: '#10B981',        // Modern Green
        text: {
          primary: '#F8FAFC',      // Crisp White
          secondary: '#E2E8F0',    // Soft Gray
          muted: '#94A3B8',        // Muted Gray
        },
        bg: {
          dark: '#0F172A',
          card: '#1E293B',
          light: '#334155',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0A0E27 0%, #1A1F3A 50%, #0A0E27 100%)',
        'gradient-accent': 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
        'gradient-gold': 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
        'gradient-mesh': 'radial-gradient(at 40% 20%, rgba(79, 70, 229, 0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(124, 58, 237, 0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(6, 182, 212, 0.3) 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fadeIn': 'fadeIn 0.5s ease-in',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'glow-blue': '0 0 40px rgba(79, 70, 229, 0.3)',
        'glow-purple': '0 0 40px rgba(124, 58, 237, 0.3)',
        'professional': '0 20px 60px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}
export default config