/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#2E5C35', // Primary action color
        'sage-green': '#E8F5E9',   // Secondary/accent for backgrounds/highlights
        'light-gray': '#F9FAFB',   // Very soft light grey for section breaks
        'dark-charcoal': '#1A1A1A',// Headings, avoiding pure black
        'light-text-gray': '#4A4A4A',// Body text
        'white': '#FFFFFF',        // Clean white for main content backgrounds
      },
      borderRadius: {
        '2xl': '1.5rem', // For cards
        '3xl': '2rem',   // For more pronounced rounding
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      spacing: {
        '16': '4rem', // Default Tailwind values might be too small for "ample padding"
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
      }
    },
  },
  plugins: [],
};