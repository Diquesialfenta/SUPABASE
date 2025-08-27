import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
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
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        nutrikids: {
          green: {
            50: "hsl(120, 60%, 95%)",
            100: "hsl(120, 55%, 90%)",
            200: "hsl(120, 50%, 80%)",
            300: "hsl(120, 45%, 70%)",
            400: "hsl(120, 40%, 60%)",
            500: "hsl(120, 50%, 45%)",
            600: "hsl(120, 55%, 35%)",
            700: "hsl(120, 60%, 25%)",
            800: "hsl(120, 65%, 15%)",
            900: "hsl(120, 70%, 10%)",
          },
          orange: {
            50: "hsl(35, 90%, 95%)",
            100: "hsl(35, 85%, 90%)",
            200: "hsl(35, 80%, 80%)",
            300: "hsl(35, 75%, 70%)",
            400: "hsl(35, 70%, 60%)",
            500: "hsl(35, 80%, 50%)",
            600: "hsl(35, 85%, 40%)",
            700: "hsl(35, 90%, 30%)",
            800: "hsl(35, 95%, 20%)",
            900: "hsl(35, 100%, 15%)",
          },
          yellow: {
            50: "hsl(50, 100%, 95%)",
            100: "hsl(50, 95%, 85%)",
            200: "hsl(50, 90%, 75%)",
            300: "hsl(50, 85%, 65%)",
            400: "hsl(50, 80%, 55%)",
            500: "hsl(50, 85%, 45%)",
            600: "hsl(50, 90%, 35%)",
            700: "hsl(50, 95%, 25%)",
            800: "hsl(50, 100%, 15%)",
            900: "hsl(50, 100%, 10%)",
          },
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
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-left": {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "fade-in-right": {
          "0%": { opacity: "0", transform: "translateX(8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.01)" },
        },
        "wiggle": {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
        "gentle-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-2px)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "icon-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-3px)" },
        },
        "icon-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.05)", opacity: "0.8" },
        },
        "subtle-shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-1px)" },
          "75%": { transform: "translateX(1px)" },
        },
        "smooth-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 3s ease-in-out infinite",
        "bounce-slow": "bounce 2s infinite",
        "fade-in": "fade-in 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        "fade-in-left": "fade-in-left 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        "fade-in-right": "fade-in-right 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        "scale-in": "scale-in 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "wiggle": "wiggle 2s ease-in-out infinite",
        "gentle-bounce": "gentle-bounce 3s ease-in-out infinite",
        "slide-up": "slide-up 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
        "icon-float": "icon-float 3s ease-in-out infinite",
        "icon-pulse": "icon-pulse 2s ease-in-out infinite",
        "subtle-shake": "subtle-shake 0.6s ease-in-out",
        "smooth-bounce": "smooth-bounce 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
