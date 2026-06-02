import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: 'hsl(var(--ivory))',
        blush: 'hsl(var(--blush))',
        champagne: 'hsl(var(--champagne))',
        beige: 'hsl(var(--beige))',
        ink: 'hsl(var(--ink))',
        rose: 'hsl(var(--rose))'
      },
      boxShadow: {
        soft: '0 18px 60px -24px rgba(110, 74, 63, 0.35)',
        glow: '0 0 0 1px rgba(181, 129, 103, 0.16), 0 24px 80px -32px rgba(196, 154, 120, 0.35)'
      },
      backgroundImage: {
        'luxury-radial': 'radial-gradient(circle at top, rgba(255,255,255,0.95), rgba(250,243,238,0.88) 42%, rgba(242,232,223,0.72) 100%)',
        'hero-overlay': 'linear-gradient(135deg, rgba(255, 251, 249, 0.96), rgba(255, 245, 240, 0.78), rgba(244, 228, 213, 0.5))'
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      borderRadius: {
        '3xl': '1.75rem'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;