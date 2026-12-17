import { LOGO_BLUE, LOGO_PATHS, LOGO_RED, LOGO_VIEWBOX } from '../logo';

/* Brand mark: the three-tower logo from the company visiting card (paths live in src/logo.js) */
export function LogoMark({ className = '' }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <path d={LOGO_PATHS.stripes} stroke={LOGO_BLUE.screen} strokeWidth="3" fill="none" />
      <path d={LOGO_PATHS.base} fill={LOGO_RED} />
    </svg>
  );
}

/* Project photos ship in two widths; cards and grids pick the 800px one */
export const srcSet = (src) =>
  src?.startsWith('/projects/') ? `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1400w` : undefined;
