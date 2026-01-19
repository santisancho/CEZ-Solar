export const themeConfig = {
  colors: {
    primary: {
      main: "#0f2a44",
      rgb: "rgb(15, 42, 68)",
      contrast: "#f4f6f0",
    },
    secondary: {
      orange: "#d9772b",
      green: "#5f7d6a",
    },
    background: {
      light: "#f4f6f0",
      dark: "#0f2a44",
    },
    text: {
      primary: "#0f2a44",
      secondary: "#5f7d6a",
      light: "#f4f6f0",
      accent: "#d9772b",
    },
    border: {
      light: "rgba(15, 42, 68, 0.1)",
      medium: "rgba(15, 42, 68, 0.2)",
    },
  },

  typography: {
    fonts: {
      display: "var(--font-glock)",
      body: "var(--font-object)",
      fallback: "system-ui, -apple-system, sans-serif",
    },
    sizes: {
      xs: "0.75rem", // 12px
      sm: "0.875rem", // 14px
      base: "0.9375rem", // 15px
      lg: "1.0625rem", // 17px
      xl: "1.125rem", // 18px
      "2xl": "1.375rem", // 22px
      "3xl": "1.75rem", // 28px
      "4xl": "2rem", // 32px
      "5xl": "2.5rem", // 40px
      "6xl": "3rem", // 48px
      "7xl": "3.75rem", // 60px
    },
    weights: {
      thin: 300,
      normal: 400,
      medium: 500,
      bold: 700,
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  spacing: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "3rem",
    "2xl": "4rem",
    "3xl": "6rem",
    "4xl": "8rem",
  },

  borderRadius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "1rem",
    xl: "1.5rem",
    full: "9999px",
  },

  shadows: {
    sm: "0 1px 2px 0 rgba(15, 42, 68, 0.05)",
    md: "0 4px 6px -1px rgba(15, 42, 68, 0.1)",
    lg: "0 10px 15px -3px rgba(15, 42, 68, 0.1)",
    xl: "0 20px 25px -5px rgba(15, 42, 68, 0.1)",
  },

  animations: {
    durations: {
      fast: "150ms",
      normal: "300ms",
      slow: "500ms",
    },
    easings: {
      easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
      easeOut: "cubic-bezier(0, 0, 0.2, 1)",
      easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    },
  },

  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  gradients: {
    primary: "linear-gradient(135deg, #0f2a44 0%, #5f7d6a 100%)",
    radial: "radial-gradient(circle at 50% 50%, rgba(217, 119, 43, 0.2) 0%, transparent 70%)",
    mesh: `
      linear-gradient(135deg, rgba(15, 42, 68, 0.15) 0%, transparent 50%),
      linear-gradient(225deg, rgba(217, 119, 43, 0.1) 0%, transparent 50%),
      linear-gradient(315deg, rgba(95, 125, 106, 0.15) 0%, transparent 50%)
    `,
    text: "linear-gradient(135deg, #0f2a44 0%, #d9772b 100%)",
    animated: `linear-gradient(
      90deg,
      #0f2a44 0%,
      #d9772b 25%,
      #5f7d6a 50%,
      #d9772b 75%,
      #0f2a44 100%
    )`,
  },

  blur: {
    sm: "4px",
    md: "12px",
    lg: "24px",
    xl: "40px",
  },

  transitions: {
    smooth: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
    bounce: "all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
  },

  zIndex: {
    base: 0,
    dropdown: 100,
    sticky: 200,
    fixed: 300,
    modal: 400,
    cursor: 9999,
  },
} as const;

export type ThemeConfig = typeof themeConfig;
