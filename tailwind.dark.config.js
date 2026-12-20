/** Dark edition (index.html) */
module.exports = {
  content: ['./index.html', './js/main.js'],
  theme: {
    extend: {
      colors: {
        brand: { 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7' },
        dark: { 950: '#07090e', 900: '#0f1422', 850: '#151c2e', 800: '#1e293b' }
      },
      fontFamily: {
        sans: ['"Outfit"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      }
    }
  },
  plugins: []
};
