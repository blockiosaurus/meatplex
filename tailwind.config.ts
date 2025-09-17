import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'meat-red': '#8B0000',
        'meat-brown': '#654321',
        'meat-pink': '#FFB6C1',
        'grill-marks': '#2F1B14',
      },
      animation: {
        'sizzle': 'sizzle 0.5s ease-in-out infinite',
        'flip': 'flip 2s ease-in-out infinite',
      },
      keyframes: {
        sizzle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '50%': { transform: 'rotateY(180deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
export default config