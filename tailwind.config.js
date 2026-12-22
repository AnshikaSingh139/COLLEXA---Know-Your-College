export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      // COLLEXA premium palette: Burgundy / Wine / Beige / Ivory / Charcoal / Muted Gold / Taupe
      ice: { DEFAULT: '#F8F5EF', 50: '#FDFBF7', 200: '#E3D9C9' },
      beige: { DEFAULT: '#E9DDCB', 200: '#DCCDB6' },
      aub: { DEFAULT: '#641E32', 700: '#7C2A41', 900: '#451522', 100: '#F0E6D6' },
      mari: { DEFAULT: '#B99A62', 600: '#9C7F4B', 100: '#F3EBDA' },
      gilt: '#DCC28F',
      sage: { DEFAULT: '#A99A8C', 600: '#857668' },
      ink: '#242020',
      slate: { 200: '#E3D9C9', 300: '#CFC6BA', 400: '#A39A92', 500: '#6F6560', 600: '#564D49', 700: '#3B3432', 800: '#242020' },
    },
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['"Playfair Display"', 'Georgia', 'serif'], hero: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'] },
    boxShadow: { soft: '0 1px 2px rgba(69,21,34,.06), 0 14px 30px -18px rgba(69,21,34,.28)', float: '0 30px 60px -28px rgba(69,21,34,.45)' },
  } },
  plugins: []
}
