// Writes public/favicon.svg: the logo on a white tile, with the card navy and white band gaps.
// Run after changing src/logo.js: node scripts/favicon.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { logoSvg, LOGO_BLUE } from '../src/logo.js';

const inner = logoSvg('', LOGO_BLUE.card, '#ffffff')
  .replace('<svg ', '<svg x="8" y="10" width="48" height="44" ')
  .replace(' class="" aria-hidden="true" focusable="false"', '');
writeFileSync(
  fileURLToPath(new URL('../public/favicon.svg', import.meta.url)),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#ffffff"/>${inner}</svg>\n`
);
console.log('favicon written');
