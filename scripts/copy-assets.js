const fs = require('fs');
const path = require('path');

const assets = [
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'favicon-48x48.png',
  'favicon.svg',
  'apple-touch-icon.png',
  'android-chrome-192x192.png',
  'android-chrome-512x512.png',
  'mstile-150x150.png'
];

const srcDir = path.join(__dirname, '..');
const distDir = path.join(__dirname, '..', 'dist');

// Создаем dist если его нет
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Копируем assets
assets.forEach(asset => {
  const srcPath = path.join(srcDir, asset);
  const distPath = path.join(distDir, asset);

  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, distPath);
    console.log(`✓ Скопирован: ${asset}`);
  } else {
    console.warn(`⚠ Файл не найден: ${asset}`);
  }
});

console.log('✓ Копирование assets завершено');

