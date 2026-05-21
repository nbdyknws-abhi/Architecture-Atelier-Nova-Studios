/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A", // Cinematic dark background
        panel: "#121212",      // Matte panel color
        accent: "#C5A880",     // Muted gold / champagne accent
        bone: "#F5F5F0",       // Premium linen off-white
        sand: "#A7A5A0",       // Soft, muted warm gray/sand
        charcoal: "#1A1A1A",   // Solid matte dark accent
        borderMuted: "#262626", // Subtle dark border
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Outfit'", "Inter", "sans-serif"],
      },
      letterSpacing: {
        superwide: "0.25em",
        extrawide: "0.15em",
      },
      animation: {
        'fade-in': 'fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
