module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./studio/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: '#3d2d52',
        'plum-mid': '#594A6B',
        'plum-light': '#8b7aa0',
        cream: '#f7f4f0',
        pearl: '#ede9e4',
        white: '#ffffff',
        'accent-green': '#2d9e6b',
        'accent-teal': '#5bb8a0',
        'text-dark': '#1a1220',
        'text-mid': '#4a3d5c',
        'text-muted': '#8a7d96',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};