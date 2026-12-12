import type { Config } from "tailwindcss"

// CHK brand tokens. Colors come from the logo (orange to amber roofline)
// and the design reference (charcoal blueprint surfaces, warm paper canvas).
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // One shared content width: 1280px max with 24px / 32px side padding.
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", md: "2rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    },
    extend: {
      colors: {
        // Primary: dark surfaces and main text
        charcoal: {
          DEFAULT: "#2A2F36",
          900: "#1F2329", // footer, deepest surface
          700: "#343A42", // raised cards on dark sections
        },
        // Primary: actions and brand accents
        orange: {
          DEFAULT: "#F28A22", // buttons, rules, icons
          deep: "#A65208", // orange text on light backgrounds (passes contrast)
        },
        // Supplemental: highlights on dark backgrounds, focus rings
        amber: {
          DEFAULT: "#FBB41A",
        },
        // Neutrals
        paper: "#F4F3F0", // light canvas
        steel: {
          100: "#D5D8DC", // body text on dark
          200: "#C9CDD2", // borders on light
          300: "#B5BAC1", // muted text on dark
          500: "#6B727B", // dashed lines on dark
          600: "#4A5058", // muted text on light
          700: "#444B54", // borders on dark
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Montserrat", "sans-serif"],
        sans: ["var(--font-body)", "Archivo", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.015em" }],
        h2: ["clamp(2.25rem, 4.2vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
      },
      letterSpacing: {
        label: "0.22em",
      },
      borderRadius: {
        sm: "2px",
      },
    },
  },
  plugins: [],
}
export default config
