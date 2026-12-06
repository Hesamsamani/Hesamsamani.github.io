import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'public');
const logoPath = path.join(publicDir, 'images', 'logo.png');

const logo = fs.readFileSync(logoPath);
const b64 = logo.toString('base64');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <filter id="cyan" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0.129
                                           0 0 0 0 0.506
                                           0 0 0 0 0.741
                                           0 0 0 1 0"/>
    </filter>
  </defs>
  <image href="data:image/png;base64,${b64}" x="6" y="6" width="52" height="52" filter="url(#cyan)"/>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg);

// The PNG icons are what mail apps show next to mail from @hesamsamani.me, so they use the
// coloured logo (Sea Whisper #0FA8B2, same shape and transparency as logo.png). logo.png stays
// white because the site uses it as a CSS mask.
const iconPath = path.join(publicDir, 'images', 'logo-sea-whisper.png');
fs.copyFileSync(iconPath, path.join(publicDir, 'favicon.png'));
fs.copyFileSync(iconPath, path.join(publicDir, 'apple-touch-icon.png'));

console.log('Generated favicon.svg, favicon.png, apple-touch-icon.png');