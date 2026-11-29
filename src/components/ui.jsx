import {
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'motion/react';

/* ---------------- reduced motion ---------------- */
export function useReducedMotion() {
  const [rm, setRm] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setRm(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return rm;
}

/* ---------------- FadeIn ---------------- */
export function FadeIn({
  children,
  delay = 0,
  duration = 1000,
  className = '',
  y = 0,
}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className={`transition-all ease-out ${className}`}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? 'translateY(0)' : `translateY(${y}px)`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* Brand mark: rainbow chevron column from the company brochure cover */
const MARK = ['#2B3A9E', '#252B6B', '#6E1A33', '#8C2420', '#C4501D', '#D08A1C', '#B9A922', '#86AE2D', '#3E8E3C', '#1E5E52', '#2B44A8'];
export function LogoMark({ className = '' }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 278" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}>
          <rect width="100" height="278" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`} fill="none" strokeWidth="11" strokeLinejoin="miter">
        {MARK.map((c, i) => {
          const y = 12 + i * 20;
          return <path key={i} d={`M-4 ${y + 64.8}L50 ${y}L104 ${y + 64.8}`} stroke={c} />;
        })}
      </g>
    </svg>
  );
}

/* Project photos ship in two widths; cards and grids pick the 800px one */
export const srcSet = (src) =>
  src?.startsWith('/projects/') ? `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1400w` : undefined;

/* ---------------- AnimatedHeading (char stagger) ---------------- */
export function AnimatedHeading({
  text,
  className = '',
  style,
  charDelay = 30,
  initialDelay = 200,
  as: Tag = 'h1',
}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), initialDelay);
    return () => clearTimeout(t);
  }, [initialDelay]);

  const lines = text.split('\n');
  let globalCharIndex = 0;

  return (
    <Tag className={className} style={style} aria-label={lines.join(' ')}>
      {lines.map((line, li) => {
        const words = line.split(' ');
        return (
          <span key={li} className="block" aria-hidden="true">
            {words.map((word, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch) => {
                  const ci = globalCharIndex++;
                  return (
                    <span
                      key={ci}
                      className="inline-block transition-all ease-out"
                      style={{
                        opacity: on ? 1 : 0,
                        transform: on ? 'translateX(0)' : 'translateX(-18px)',
                        transitionDuration: '500ms',
                        transitionDelay: `${ci * charDelay}ms`,
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
                {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------------- Scroll Reveal ---------------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 20, mass: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Counter ---------------- */
export function Counter({
  to,
  suffix = '',
  prefix = '',
  duration = 1800,
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [v, setV] = useState(0);
  const rm = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (rm) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, rm]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
}

/* ---------------- Magnetic button ---------------- */
export function Magnetic({
  children,
  className = '',
  href,
  onClick,
  strength = 0.35,
  target,
  rel,
  type,
}) {
  const ref = useRef(null);
  const rm = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e) => {
    if (rm || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = href ? motion.a : motion.button;
  return (
    <Comp
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      type={type}
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      data-cursor="hover"
      className={className}
    >
      {children}
    </Comp>
  );
}

/* ---------------- Tilt card ---------------- */
export function Tilt({
  children,
  className = '',
  max = 6,
}) {
  const ref = useRef(null);
  const rm = useReducedMotion();
  const [t, setT] = useState('');
  const move = (e) => {
    if (rm || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT(
      `perspective(1000px) rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg) translateZ(0)`
    );
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => setT('')}
      style={{ transform: t, transition: 'transform .45s cubic-bezier(.22,1,.36,1)' }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ---------------- Molten background mesh ---------------- */
export function MoltenMesh({ opacity = 0.55 }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ opacity }}
      aria-hidden
    >
      <div
        className="blob drift-1"
        style={{
          width: '46vw',
          height: '46vw',
          left: '-8vw',
          top: '-10vh',
          background: 'radial-gradient(circle, rgba(255,90,31,.55), transparent 65%)',
        }}
      />
      <div
        className="blob drift-2"
        style={{
          width: '40vw',
          height: '40vw',
          right: '-6vw',
          top: '20vh',
          background: 'radial-gradient(circle, rgba(232,160,0,.42), transparent 65%)',
        }}
      />
      <div
        className="blob drift-3"
        style={{
          width: '34vw',
          height: '34vw',
          left: '35vw',
          bottom: '-14vh',
          background: 'radial-gradient(circle, rgba(212,61,111,.32), transparent 65%)',
        }}
      />
    </div>
  );
}

/* ---------------- Section container ---------------- */
export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}

/* ---------------- Section label ---------------- */
export function Label({ n, children, light = false }) {
  return (
    <div className={`mono flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase ${light ? 'text-[#5A5F68]' : 'text-[#7A7F88]'}`}>
      <span className="text-[#FF5A1F]">{n}</span>
      <span className={`h-px w-8 ${light ? 'bg-[#0B0D0E]/20' : 'bg-[#7A7F88]/40'}`} />
      {children}
    </div>
  );
}

/* ---------------- Architectural Corner Crosshairs ---------------- */
export function CornerCrosshairs({ light = false }) {
  const c = light ? 'text-[#0B0D0E]/25' : 'text-white/20';
  return (
    <>
      <span className={`mono absolute top-2 left-2 pointer-events-none text-[10px] ${c}`}>+</span>
      <span className={`mono absolute top-2 right-2 pointer-events-none text-[10px] ${c}`}>+</span>
      <span className={`mono absolute bottom-2 left-2 pointer-events-none text-[10px] ${c}`}>+</span>
      <span className={`mono absolute bottom-2 right-2 pointer-events-none text-[10px] ${c}`}>+</span>
    </>
  );
}

/* ---------------- Technical Annotation Badge ---------------- */
export function TechBadge({ code, label, light = false }) {
  return (
    <div className={`mono inline-flex items-center gap-2 rounded border px-2.5 py-1 text-[10px] tracking-wider uppercase ${
      light ? 'border-[#0B0D0E]/15 bg-[#0B0D0E]/5 text-[#5A5F68]' : 'border-white/10 bg-white/5 text-[#7A7F88]'
    }`}>
      <span className="text-[#FF5A1F] font-semibold">{code}</span>
      <span className="opacity-40">|</span>
      <span>{label}</span>
    </div>
  );
}
