import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

import {
  animationTokens,
  colorTokens,
  radiusTokens,
  shadowTokens,
  spacingTokens,
  typographyTokens,
  zIndexTokens,
} from "./theme/tokens";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./guards/**/*.{ts,tsx}",
    "./layouts/**/*.{ts,tsx}",
    "./modules/**/*.{ts,tsx}",
    "./navigation/**/*.{ts,tsx}",
    "./providers/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: colorTokens,
      spacing: spacingTokens,
      borderRadius: radiusTokens,
      boxShadow: shadowTokens,
      zIndex: zIndexTokens,
      fontFamily: typographyTokens.fontFamily,
      fontSize: typographyTokens.fontSize,
      keyframes: animationTokens.keyframes,
      animation: animationTokens.animation,
    },
  },
  plugins: [forms],
};

export default config;
