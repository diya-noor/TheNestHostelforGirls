import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#fff7ed",
          100: "#ffedd5",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#431407",
          950: "#0d0800",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans:  ["Inter", "sans-serif"],
        script:["Dancing Script", "cursive"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0d0800 0%, #431407 50%, #9a3412 100%)",
        "card-gradient": "linear-gradient(135deg, rgba(154,52,18,0.3), rgba(194,65,12,0.1))",
      },
      boxShadow: {
        "glow-purple": "0 0 30px rgba(234, 88, 12, 0.5)",
        "glow-violet": "0 0 20px rgba(249, 115, 22, 0.4)",
        "glow-sm":     "0 0 10px rgba(249, 115, 22, 0.3)",
      },
      animation: {
        float:        "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        shimmer:      "shimmer 2s linear infinite",
        "spin-slow":  "spin 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
