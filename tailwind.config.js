module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Option A: A smart hybrid stack (Applies Inter for English, Noto for Bangla automatically)
        sans: ['var(--font-inter)', 'var(--font-noto-bengali)', 'sans-serif'],
        
        // Option B: Distinct utility classes if you want to apply them manually
        englishOnly: ['var(--font-inter)', 'sans-serif'],
        banglaOnly: ['var(--font-noto-bengali)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
