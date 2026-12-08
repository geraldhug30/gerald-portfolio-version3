import type { Config } from "tailwindcss";
import daisyui from "daisyui";

/**
 * Tailwind + daisyUI configuration.
 * Palette is taken from the portrait: charcoal-slate suit, navy tie, pale shirt blue,
 * plus one warm "signal amber" accent used sparingly for emphasis.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        gerald: {
          primary: "#1f3b5c",
          "primary-content": "#f6f7f4",
          secondary: "#56677a",
          "secondary-content": "#f6f7f4",
          accent: "#c8702a",
          "accent-content": "#1c140b",
          neutral: "#1c232b",
          "neutral-content": "#eceee9",
          "base-100": "#f5f5f1",
          "base-200": "#ebebe5",
          "base-300": "#d9dad1",
          "base-content": "#1c232b",
          success: "#2f7d5b",
          warning: "#b7791f",
          error: "#b4413c",
          info: "#3b6ea8",
          "--rounded-box": "1.25rem",
          "--rounded-btn": "9999px", // fully rounded buttons everywhere
          "--rounded-badge": "9999px",
        },
      },
      {
        "gerald-dark": {
          primary: "#9cbbe0",
          "primary-content": "#0f1a26",
          secondary: "#93a3b3",
          "secondary-content": "#0f1a26",
          accent: "#e59a55",
          "accent-content": "#1c140b",
          neutral: "#262e38",
          "neutral-content": "#e6e8ea",
          "base-100": "#14191f",
          "base-200": "#1b2129",
          "base-300": "#2a323c",
          "base-content": "#e4e6e3",
          success: "#5fb58c",
          warning: "#d9a441",
          error: "#e07b75",
          info: "#7fa8d9",
          "--rounded-box": "1.25rem",
          "--rounded-btn": "9999px",
          "--rounded-badge": "9999px",
        },
      },
    ],
    darkTheme: "gerald-dark", // follows the visitor's OS setting automatically
    logs: false,
  },
};

export default config;
