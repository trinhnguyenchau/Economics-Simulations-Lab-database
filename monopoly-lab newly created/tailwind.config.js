/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        mono: ['"Courier New"', 'monospace'],
      },
      colors: {
        emerald: { lab: '#1D9E75' },
        amber: { lab: '#BA7517' },
        coral: { lab: '#D85A30' },
        indigo: { lab: '#534AB7' },
      },
    },
  },
  plugins: [],
}
