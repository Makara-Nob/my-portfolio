/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1F2937', // Dark Slate Gray
        secondary: '#3B82F6', // Sky Blue
        textPrimary: '#EDEADE', // Light Grayish White
        textSecondary: '#6B7280', // Gray
        backgroundLight: '#F3F4F6', // Light Gray Background
        hoverEffect: '#2563EB', // Blue for Hover
        success: '#10B981', // Emerald Green
        error: '#DC2626', // Red
      },
    },
  },
  plugins: [],
};
