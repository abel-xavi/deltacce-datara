/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: '#0e3061', // Deep indigo - headings, primary text, nav
        signal: '#fe572a', // Signal orange - CTAs, links, accents, hover states
        teal: '#065964',   // Secondary accent - dividers, icons, tags
        ink: '#2a2a28',    // Charcoal - body text
        paper: '#f7f1e4',  // Paper cream - primary background
        cyberDark: '#071324', // Deep Cyber Midnight Indigo (from introscreen)
        cyberCard: '#0b1f3a', // Cyber card background
        cyberBorder: '#143156', // Cyber subtle border
      },
      fontFamily: {
        heading: ['"BBH Bogle"', '"BBH Sans Bogle"', 'sans-serif'],
        body: ['"Lexend Exa"', 'sans-serif'],
        datara: ['"Orbitron"', '"Chakra Petch"', 'sans-serif'],
        cyber: ['"Chakra Petch"', '"Orbitron"', 'sans-serif'],
        space: ['"Space Grotesk"', '"Lexend Exa"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
