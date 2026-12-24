import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMG, clients, galleryShots, projectByNo, projects } from '../data';
import { Counter, Container, Label, Reveal, Tilt, useReducedMotion, CornerCrosshairs, TechBadge, srcSet } from './ui';

gsap.registerPlugin(ScrollTrigger);

/* ============ Ticker ============ */
export function Ticker() {
  const names = projects.slice(0, 18).map((p) => p.name);
  const row = [...names, ...names];
  return (
    <div className="marquee-pause relative overflow-hidden border-y border-white/10 bg-[#0B0D0E] py-4">
      <div className="flex w-max marquee-track">
        {row.map((n, i) => (
          <span
            key={i}
            className="mono flex items-center gap-6 px-6 text-[11px] tracking-[0.22em] whitespace-nowrap text-[#7A7F88] uppercase"
          >
            <span className="h-1 w-1 rounded-full bg-[#FF5A1F]" />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============ Trust / Stats strip (Light Section) ============ */
const STATS = [
  { n: new Date().getFullYear() - 1992, s: '', label: 'Years in operation', sub: 'Since 1992' },
  { n: projects.length, s: '', label: 'Completed projects', sub: 'Across 7 cities' },
  { n: clients.length, s: '', label: 'Named clients', sub: 'Incl. ITC Hotels & K. Raheja' },
  { n: 250, s: 'K', label: 'Sq.ft largest build', sub: 'ITC Grand Chola' },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#F1EEE7] text-[#0B0D0E] py-24 md:py-32">
      <CornerCrosshairs light />
      <Container className="relative">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Label n="01" light>Trust &amp; Scale</Label>
            <TechBadge code="EST. 1992" label="Grant Road, Mumbai" light />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="text-4xl font-light tracking-tight text-[#0B0D0E] md:text-6xl lg:text-7xl leading-[1.08]" style={{ letterSpacing: '-0.04em' }}>
                {new Date().getFullYear() - 1992} years<br />
                <span className="font-medium text-[#FF5A1F]">on Mumbai sites.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-[#4A4F58] md:text-lg">
                Since 1992, Alka Enterprises has done structural repair, civil works and turnkey fit-outs with its own workers and its own site supervisors.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-[#0B0D0E]/15 pt-12 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="border-l-2 border-[#FF5A1F] pl-5">
                <div className="mono text-4xl font-semibold tracking-tight text-[#0B0D0E] md:text-5xl lg:text-6xl">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <p className="mt-3 text-sm font-medium text-[#0B0D0E]">{s.label}</p>
                <p className="mono mt-1 text-[11px] tracking-wider text-[#6A6F78] uppercase">
                  {s.sub}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

// Tells visitors the photo opens something: "3 photos" or "View photo".
const photoCount = (no) => {
  const n = projectByNo(no)?.imgs?.length || 1;
  return n > 1 ? `View ${n} photos` : 'View project';
};

/* ============ Design. Build. Restore. ============ */
const TRIPLE = [
  {
    word: 'Design.',
    body: 'We prepare drawings, detailing and BOQs in-house, so the people who price the job are the people who build it.',
    img: IMG.itcLobby,
    no: '26',
    tag: 'ITC Grand Chola, Chennai',
  },
  {
    word: 'Build.',
    body: 'RCC framing, structural strengthening and turnkey civil work, done by our own labour under our own supervisors.',
    img: IMG.hasniVillaSite,
    no: '35',
    tag: 'Hasni Villa, Sikar',
  },
  {
    word: 'Restore.',
    body: 'Waterproofing, façade repair and heritage restoration on occupied buildings, phased around the people living in them.',
    img: IMG.gangaVihar,
    no: '29',
    tag: 'Ganga Vihar, Marine Drive',
  },
];

export function Triple({ onOpen }) {
  return (
    <section className="relative bg-[#0B0D0E] py-16 md:py-32" id="services-intro">
      <Container>
        <Reveal>
          <Label n="02">What we do</Label>
        </Reveal>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {TRIPLE.map((t, i) => (
            <Reveal key={t.word} delay={i * 0.1}>
              <div className="group grid grid-cols-1 items-center gap-6 py-10 md:grid-cols-12">
                <h3
                  className="col-span-4 text-5xl font-light tracking-tight text-[#F1EEE7] transition-colors duration-500 group-hover:text-[#FF5A1F] md:text-6xl lg:text-7xl"
                  style={{ letterSpacing: '-0.045em' }}
                >
                  {t.word}
                </h3>
                <p className="col-span-5 max-w-md text-base text-[#7A7F88] leading-relaxed">{t.body}</p>
                <button
                  type="button"
                  onClick={() => onOpen(projectByNo(t.no), t.img)}
                  data-cursor="view"
                  aria-label={`View ${t.tag} project photos`}
                  className="col-span-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
                >
                  <Tilt className="relative overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={t.img}
                      srcSet={srcSet(t.img)}
                      sizes="(min-width: 768px) 25vw, 100vw"
                      alt={t.tag}
                      loading="lazy"
                      className="h-40 w-full scale-105 object-cover grayscale transition-all duration-700 group-hover:scale-100 group-hover:grayscale-0"
                    />
                  </Tilt>
                  <span className="mono mt-2.5 block text-[10px] tracking-[0.22em] text-[#FF5A1F] uppercase">
                    {t.tag}
                  </span>
                  <span className="mt-1 block text-[13px] text-[#B9BDC4]">{photoCount(t.no)}</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ============ Pinned horizontal gallery ============ */
export function PinnedGallery({ onOpen }) {
  const wrap = useRef(null);
  const track = useRef(null);
  const rm = useReducedMotion();
  // Lazy photos arrive late on slow connections and show as dark cards mid-scroll.
  // Start loading them at the first scroll, several screens before the gallery: loading them
  // with the page blocked phones for about two seconds.
  const [eager, setEager] = useState(false);
  useEffect(() => {
    const go = () => setEager(true);
    window.addEventListener('scroll', go, { once: true, passive: true });
    return () => window.removeEventListener('scroll', go);
  }, []);

  useEffect(() => {
    if (rm) return;
    const el = track.current;
    const w = wrap.current;
    if (!el || !w) return;

    const ctx = gsap.context(() => {
      // a function, so a resize or phone rotation re-measures (invalidateOnRefresh)
      const dist = () => el.scrollWidth - window.innerWidth + 96;
      const tw = gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: w,
          start: 'top top',
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tw.kill();
      };
    }, wrap);
    return () => ctx.revert();
  }, [rm]);

  return (
    <section id="gallery" className="relative bg-[#0B0D0E]">
      <div ref={wrap} className="relative overflow-hidden">
        <div className="flex h-[100svh] min-h-[600px] flex-col justify-center">
          <Container className="mb-8">
            <Label n="03">Selected work · 2003 to 2026</Label>
            <h2
              className="mt-4 max-w-2xl text-3xl font-light text-[#F1EEE7] md:text-5xl"
              style={{ letterSpacing: '-0.04em' }}
            >
              Ten sites <span className="font-semibold text-[#FF5A1F]">from our project list.</span>
            </h2>
          </Container>
           <div className="hide-scroll overflow-x-auto md:overflow-visible">
             <div
               ref={track}
               className="flex w-max gap-5 px-6 will-change-transform md:px-12 lg:px-16"
             >
               {galleryShots.map((g, i) => (
                 <button
                   type="button"
                   key={i}
                   onClick={() => onOpen(projectByNo(g.no), g.img)}
                   data-cursor="view"
                   aria-label={`View ${g.title} project photos`}
                   className="group relative block text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#FF5A1F] h-[46vh] max-h-[420px] min-h-[280px] w-[78vw] shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:w-[52vw] md:w-[34vw] lg:w-[26vw]"
                 >
                   <img
                     src={g.img}
                     srcSet={srcSet(g.img)}
                     sizes="(min-width: 1024px) 26vw, (min-width: 640px) 52vw, 78vw"
                     alt={g.title}
                     loading={eager ? 'eager' : 'lazy'}
                     decoding="async"
                     style={g.pos ? { objectPosition: g.pos } : undefined}
                     className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                   />
                   <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                   <span className="absolute inset-x-0 bottom-0 block p-5">
                     <span className="mono text-[10px] tracking-[0.25em] text-[#FF5A1F]">
                       {String(i + 1).padStart(2, '0')}
                     </span>
                     <span className="mt-1 block text-lg font-medium text-white">{g.title}</span>
                     <span className="block text-[13px] text-[#B9BDC4]">{g.meta}</span>
                     <span className="mt-2 block text-[13px] font-medium text-[#FF5A1F]">{photoCount(g.no)}</span>
                   </span>
                 </button>
               ))}
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}
