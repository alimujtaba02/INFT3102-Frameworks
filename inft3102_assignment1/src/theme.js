//this colour theme was generated via chatGPT based on the mockup provided
import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#f6fce9" },
          100: { value: "#e4f8c7" },
          200: { value: "#ccf093" },
          300: { value: "#afe45c" },
          400: { value: "#95d235" },
          500: { value: "#7fb322" },
          600: { value: "#6f9a42" },
          700: { value: "#4d7c0f" },
          800: { value: "#3f6212" },
          900: { value: "#2f4a0c" },
        },
        earth: {
          400: { value: "#6f5b3a" },
          500: { value: "#4a3520" },
        },
        cream: {
          100: { value: "#fbf7ef" },
          200: { value: "#f6ead6" },
          300: { value: "#efe3c6" },
        },
      },
      radii: {
        xl: { value: "24px" },
      },
      shadows: {
        soft: { value: "0 12px 24px rgba(60, 42, 16, 0.12)" },
      },
    },
    semanticTokens: {
      colors: {
        text: { value: "#3a2c1a" },
        background: { value: "#f6f0e3" },
        subtle: { value: "#8b7756" },
        card: { value: "#fbf7ef" },
        divider: { value: "rgba(60, 42, 16, 0.1)" },
      },
    },
    globalCss: {
      body: {
        bg: "{colors.background}",
        color: "{colors.text}",
        fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif",
      },
      '*, *::before, *::after': {
        boxSizing: 'border-box',
      },
    },
  },
})

// Create the Chakra styling engine
const system = createSystem(defaultConfig, config)

export default system
