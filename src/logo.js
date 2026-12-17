// Alka Enterprises logo: three towers with chevron bands and a red wavy base, as on the company card.
// Shared by the React header and footer (components/brand.jsx), the static first-paint shell
// (vite.seo.js) and public/favicon.svg (scripts/favicon.mjs).
//
// Each tower is a solid blue shape. Zig-zag lines in the background colour cut it into bands,
// which gives the stacked, shaded look of the card. Pass `gap` as the colour behind the logo.

// Tower outlines, each with its x range and top edge.
const TOWERS = [
  { d: 'M4 84V40H30V84Z', x: [4, 30], top: 40 },
  { d: 'M33 84V14H39V6H56V14H62V84Z', x: [33, 62], top: 6 },
  { d: 'M66 84V30H94V84Z', x: [66, 94], top: 30 },
];
const BOTTOM = 82;
const BAND = 4.6; // distance between zig-zag bands
const AMP = 2.2; // zig-zag height
const ZIG = 3.2; // width of one zig

// Zig-zag bands across each tower: each band zig-zags left to right, so it reads as a chevron row.
const zigzag = ({ x: [a, b], top }) => {
  const rows = [];
  for (let y = top + BAND; y <= BOTTOM; y += BAND) {
    let d = `M${a} ${y.toFixed(1)}`;
    let up = true;
    for (let x = a + ZIG; x <= b + 0.01; x += ZIG) {
      d += `L${x.toFixed(1)} ${(up ? y - AMP : y).toFixed(1)}`;
      up = !up;
    }
    rows.push(d);
  }
  return rows.join('');
};

const TOWER_PATH = TOWERS.map((t) => t.d).join('');
// Right-hand side of each tower, drawn darker, so the blocks read as solid 3D forms.
const SIDE = 4;
const SIDE_PATH = TOWERS.map(({ x: [, b], top }) =>
  `M${b} ${top}L${b + SIDE} ${top - 3}V${BOTTOM - 3}L${b} ${BOTTOM}Z`
).join('');
const GAP_PATH = TOWERS.map(zigzag).join('');
// Wavy red base, tipped up under the towers.
const BASE = 'M0 90Q6 84 14 87T30 86T46 86T62 86T78 87T94 86L100 85V92H0Z';

// The card navy is too dark on the dark site, so the screen version uses a lighter blue.
export const LOGO_BLUE = { card: '#2B2F8F', screen: '#6B78F0' };
export const LOGO_RED = '#E0262B';
export const LOGO_VIEWBOX = '0 0 100 92';

export const logoSvg = (cls = '', blue = LOGO_BLUE.screen, gap = '#0B0D0E', shade = LOGO_BLUE.card) =>
  `<svg viewBox="${LOGO_VIEWBOX}" class="${cls}" aria-hidden="true" focusable="false"><path d="${SIDE_PATH}" fill="${shade}"/><path d="${TOWER_PATH}" fill="${blue}"/><path d="${GAP_PATH}" stroke="${gap}" stroke-width="1.5" fill="none" stroke-linejoin="round"/><path d="${BASE}" fill="${LOGO_RED}"/></svg>`;

export const LOGO_PATHS = { towers: TOWER_PATH, side: SIDE_PATH, gaps: GAP_PATH, base: BASE };
