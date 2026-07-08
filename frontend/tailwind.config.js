/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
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
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
        // Standard tailwind scale overrides for global propagation
        'xs': ['14px', { lineHeight: '1.6', fontWeight: '500' }], // Metadata: 14px, 500
        'sm': ['15px', { lineHeight: '1.6', fontWeight: '400' }], // Description: 15px, 400 (also labels & helper)
        'base': ['16px', { lineHeight: '1.6', fontWeight: '400' }], // Body: 16px, 400
        'lg': ['17px', { lineHeight: '1.6' }],
        'xl': ['20px', { lineHeight: '1.6', fontWeight: '600' }], // Card Title: 20px, 600
        '2xl': ['24px', { lineHeight: '1.6', fontWeight: '600' }], // Section Title: 24px, 600
        '3xl': ['34px', { lineHeight: '1.6', fontWeight: '700' }], // Page Title: 34px, 700
        '4xl': ['34px', { lineHeight: '1.6', fontWeight: '700' }], // Page Title: 34px, 700
      },
    },
  },
  plugins: [],
}

