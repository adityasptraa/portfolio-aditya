/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        monoBlue: {
          50: "#F4F8FD",
          100: "#E8F1FB",
          200: "#D0E2F7",
          300: "#A8CBF0",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E3A5F",
          900: "#0F2744",
          950: "#07172B",
        },
      },
      animation: {
        "pulse-slow": "pulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
