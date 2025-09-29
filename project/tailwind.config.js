/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#111827', // E.g., gray-900
        surface: '#1f2937',    // E.g., gray-800
        primary: '#3b82f6',     // E.g., blue-500
        accent: '#2dd4bf',      // E.g., teal-400
        'text-primary': '#f9fafb',   // E.g., gray-50
        'text-secondary': '#9ca3af', // E.g., gray-400
      },
    },
  },
  plugins: [],
};
