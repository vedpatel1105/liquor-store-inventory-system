import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#7B021D", // Crimson Wine
          foreground: "#F5F5DA", // Ivory Cream
        },
        secondary: {
          DEFAULT: "#F5F5DA", // Ivory Cream
          foreground: "#7B021D", // Crimson Wine
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "rgba(245, 245, 218, 0.1)", // Ivory Cream with opacity
          foreground: "#7B021D", // Crimson Wine
        },
        accent: {
          DEFAULT: "rgba(123, 2, 29, 0.1)", // Crimson Wine with opacity
          foreground: "#7B021D", // Crimson Wine
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        ivory: {
          50: "#FDFDF7",
          100: "#F5F5DA", // Main Ivory Cream
          200: "#EFEECC",
          300: "#E8E7BE",
          400: "#E2E0B0",
          500: "#DBDAA2",
          600: "#C4C392",
          700: "#ADAC82",
          800: "#969571",
          900: "#7F7E61",
        },
        wine: {
          50: "#FCE4E8",
          100: "#F8C9D1",
          200: "#F0A3B3",
          300: "#E87D95",
          400: "#E05777",
          500: "#D83159",
          600: "#B02747",
          700: "#891D35",
          800: "#7B021D", // Main Crimson Wine
          900: "#5A0115",
          950: "#3D000E",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        bounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        slideIn: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        rotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        scale: {
          "0%": { transform: "scale(0.95)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 2s infinite linear",
        float: "float 3s ease-in-out infinite",
        pulse: "pulse 2s ease-in-out infinite",
        bounce: "bounce 2s ease-in-out infinite",
        slideIn: "slideIn 0.5s ease-out",
        fadeIn: "fadeIn 0.5s ease-out",
        rotate: "rotate 2s linear infinite",
        scale: "scale 0.3s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
