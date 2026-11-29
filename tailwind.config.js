export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { obs: '#080910', navy: '#101426', violet: '#885CFF', blue: '#386BFF', cyan: '#48DDF2', pearl: '#F3F2F8', silver: '#9DA5B8', magenta: '#EC66CA' },
    fontFamily: { display: ['Syne', 'system-ui', 'sans-serif'], sans: ['Inter', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'] },
  } },
}
