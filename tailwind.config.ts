import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      colors: {
        'cyber-yellow': 'var(--cyber-yellow)',
        'cyber-blue': 'var(--cyber-blue)',
        'cyber-red': 'var(--cyber-red)',
        'cyber-black': 'var(--cyber-black)',
        'cyber-gray': 'var(--cyber-gray)',
        'cyber-green': 'var(--cyber-green)',
      },
      fontFamily: {
        cyber: ['Orbitron', 'sans-serif'],
        mono: ['Rajdhani', 'monospace'],
      },
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      animation: {
        'glitch-1': 'glitch1 2s infinite linear alternate-reverse',
        'glitch-2': 'glitch2 3s infinite linear alternate-reverse',
        'pulse-fast': 'pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 6s linear infinite',
      },
      backgroundImage: {
        noise: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        glitch1: {
          '0%': { clip: 'rect(20px, 9999px, 10px, 0)' },
          '10%': { clip: 'rect(40px, 9999px, 50px, 0)' },
          '20%': { clip: 'rect(80px, 9999px, 90px, 0)' },
          '30%': { clip: 'rect(10px, 9999px, 30px, 0)' },
          '40%': { clip: 'rect(60px, 9999px, 70px, 0)' },
          '50%': { clip: 'rect(20px, 9999px, 10px, 0)' },
          '60%': { clip: 'rect(40px, 9999px, 50px, 0)' },
          '70%': { clip: 'rect(80px, 9999px, 90px, 0)' },
          '80%': { clip: 'rect(10px, 9999px, 30px, 0)' },
          '90%': { clip: 'rect(60px, 9999px, 70px, 0)' },
          '100%': { clip: 'rect(20px, 9999px, 10px, 0)' },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }: { addUtilities: (utilities: Record<string, Record<string, string>>) => void }) {
      const newUtilities = {
        '.clip-cyber': {
          'clip-path': 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
        },
        '.clip-cyber-tl': {
          'clip-path': 'polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)',
        },
        '.clip-cyber-both': {
          'clip-path': 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)',
        },
        '.text-glow-blue': {
          'text-shadow': '0 0 10px rgba(0, 240, 255, 0.7), 0 0 20px rgba(0, 240, 255, 0.5)',
        },
        '.text-glow-red': {
          'text-shadow': '0 0 10px rgba(255, 0, 60, 0.7), 0 0 20px rgba(255, 0, 60, 0.5)',
        },
        '.text-glow-yellow': {
          'text-shadow': '0 0 10px rgba(252, 238, 10, 0.7), 0 0 20px rgba(252, 238, 10, 0.5)',
        },
        '.text-glow-green': {
          'text-shadow': '0 0 10px rgba(0, 255, 65, 0.7), 0 0 20px rgba(0, 255, 65, 0.5)',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}
