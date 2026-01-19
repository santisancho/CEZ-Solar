export const themeConfig = {
  colors: {
    primary: {
      main: '#0f2a44',
      rgb: 'rgb(15, 42, 68)',
      contrast: '#f4f6f0'
    },
    secondary: {
      orange: '#d9772b',
      green: '#5f7d6a'
    },
    background: {
      light: '#f4f6f0',
      dark: '#0f2a44'
    },
    text: {
      primary: '#0f2a44',
      secondary: '#5f7d6a',
      light: '#f4f6f0',
      accent: '#d9772b'
    },
    border: {
      light: 'rgba(15, 42, 68, 0.1)',
      medium: 'rgba(15, 42, 68, 0.2)'
    }
  },

  typography: {
    fonts: {
      display: 'var(--font-glock)',
      body: 'var(--font-object)',
      fallback: 'system-ui, -apple-system, sans-serif'
    },
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem'
    },
    weights: {
      thin: 300,
      normal: 400,
      medium: 500,
      bold: 700
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75
    }
  },

  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    '2xl': '4rem',
    '3xl': '6rem',
    '4xl': '8rem'
  },

  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px'
  },

  shadows: {
    sm: '0 1px 2px 0 rgba(15, 42, 68, 0.05)',
    md: '0 4px 6px -1px rgba(15, 42, 68, 0.1)',
    lg: '0 10px 15px -3px rgba(15, 42, 68, 0.1)',
    xl: '0 20px 25px -5px rgba(15, 42, 68, 0.1)'
  },

  animations: {
    durations: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms'
    },
    easings: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)'
    }
  },

  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  }
} as const;

export type ThemeConfig = typeof themeConfig;
