const fs = require('fs');
const path = require('path');
const { minify } = require('html-minifier-terser');

const srcHtml = path.join(__dirname, '..', 'src', 'index.html');
const distHtml = path.join(__dirname, '..', 'dist', 'index.html');

let html = fs.readFileSync(srcHtml, 'utf8');

// Обновляем пути к минифицированным файлам
html = html.replace('css/style.css', 'css/style.min.css');
html = html.replace('js/main.js', 'js/main.min.js');

// Минифицируем HTML
const minified = minify(html, {
  collapseWhitespace: true,
  removeComments: true,
  minifyCSS: true,
  minifyJS: true,
  removeAttributeQuotes: true,
  removeEmptyAttributes: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  removeStyleLinkTypeAttributes: true,
  useShortDoctype: true
});

fs.writeFileSync(distHtml, minified);
console.log('✓ HTML минифицирован и сохранен');

