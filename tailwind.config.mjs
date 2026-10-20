import refinedTechPreset from '@synthex-engineers/refined-tech/tailwind-preset';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [refinedTechPreset],
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './node_modules/@synthex-engineers/refined-tech/dist/**/*.{astro,js}',
    '../../node_modules/@synthex-engineers/refined-tech/dist/**/*.{astro,js}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          pistachio: '#E0F9B5',
          'pistachio-muted': '#E0F9B526',
          charcoal: '#111111',
          'charcoal-deep': '#0A0A0A',
          slate: '#2A2A2A',
          'slate-dark': '#1E1E1E',
          'slate-border': '#262626',
          snow: '#F4FDE4',
          void: '#000000',
          gold: '#D4AF37',
        },
      },
      fontFamily: {
        display: ['Outfit', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        code: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        squircle: '52px',
      },
      boxShadow: {
        'glow-pistachio': '0 0 25px rgba(224, 249, 181, 0.15)',
        'card-subtle': '0 4px 20px rgba(0, 0, 0, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
