// Alka Enterprises logo, redrawn from the company visiting card: three striped towers on a red base.
// Shared by the React header/footer (ui.jsx), the static first-paint shell (vite.seo.js) and favicon.svg.
const TOWERS = [
  [4, 28, 46], // left: x from, x to, top
  [31, 57, 4], // middle, tallest
  [60, 88, 30], // right
];
const STRIPES = TOWERS.flatMap(([a, b, top]) => {
  const d = [];
  for (let y = top + 3; y <= 78; y += 5.5) d.push(`M${a} ${(y + 1.4).toFixed(1)}L${b} ${(y - 1.4).toFixed(1)}`);
  return d;
}).join('');
const BASE = 'M2 90L2 84Q9 79 16 83T30 82Q37 78 44 82T58 81Q66 78 74 82T90 82L98 84L98 90Z';

// On the dark site the card's navy is too dark to read, so the screen version uses a lighter blue.
export const LOGO_BLUE = { card: '#2B2F8F', screen: '#6B78F0' };
export const LOGO_RED = '#E0262B';
export const LOGO_VIEWBOX = '0 0 100 92';

export const logoSvg = (cls = '', blue = LOGO_BLUE.screen) =>
  `<svg viewBox="${LOGO_VIEWBOX}" class="${cls}" aria-hidden="true" focusable="false"><path d="${STRIPES}" stroke="${blue}" stroke-width="3" fill="none"/><path d="${BASE}" fill="${LOGO_RED}"/></svg>`;

export const LOGO_PATHS = { stripes: STRIPES, base: BASE };
