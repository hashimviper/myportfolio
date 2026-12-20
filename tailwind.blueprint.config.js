/** Blueprint edition (blueprint/index.html) */
module.exports = {
  content: ['./blueprint/index.html', './js/blueprint.js'],
  theme: {
    extend: {
      colors: {
        blueprint: {
          page: '#F8FAFC', card: '#F1F5F9', blue: '#1E3A8A', teal: '#0F766E',
          amber: '#B45309', slate: '#0F172A', muted: '#475569', border: '#CBD5E1'
        }
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      }
    }
  },
  plugins: []
};
