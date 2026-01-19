import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          main: '#0f2a44',
          contrast: '#f4f6f0',
        },
        secondary: {
          orange: '#d9772b',
          green: '#5f7d6a',
        },
      },
      fontFamily: {
        display: ['var(--font-glock)', 'system-ui', 'sans-serif'],
        body: ['var(--font-object)', 'system-ui', 'sans-serif'],
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};

export default config;
