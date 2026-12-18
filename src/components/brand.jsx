import { LOGO_BLUE, LOGO_PATHS, LOGO_RED, LOGO_VIEWBOX } from '../logo';

/* Brand mark: the three chevron-banded towers from the company card (paths live in src/logo.js).
   `gap` is the colour behind the logo; the zig-zag bands are cut in that colour. */
export function LogoMark({ className = '', gap = '#0B0D0E' }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <path d={LOGO_PATHS.side} fill={LOGO_BLUE.card} />
      <path d={LOGO_PATHS.towers} fill={LOGO_BLUE.screen} />
      <path d={LOGO_PATHS.gaps} stroke={gap} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      <path d={LOGO_PATHS.base} fill={LOGO_RED} />
    </svg>
  );
}

/* Owner-supplied lockup (public/logo.webp, 800x168, transparent). Made for dark backgrounds: size it by height. */
export function Logo({ className = '' }) {
  return <img src="/logo.webp" alt="Alka Enterprises, Engineers & Contractors" width="800" height="168" className={className} />;
}

/* Project photos ship in two widths; cards and grids pick the 800px one */
export const srcSet = (src) =>
  src?.startsWith('/projects/') ? `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1400w` : undefined;
