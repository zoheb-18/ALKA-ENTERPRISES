import { useEffect, useMemo, useRef, useState } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMG, featured, projects, services, servicePages, workUrl } from '../data';
import { Label, Reveal, Tilt, Container, srcSet } from './ui';

/* ============ Services ============ */
export function Services() {
  return (
    <section id="services" className="relative bg-[#0B0D0E] py-24 md:py-32">
      <Container>
        <Reveal>
          <Label n="04">Capabilities</Label>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            className="mt-4 max-w-3xl text-3xl font-light text-[#F1EEE7] md:text-5xl lg:text-6xl leading-tight"
            style={{ letterSpacing: '-0.04em' }}
          >
            Six kinds of work,<br />
            <span className="font-semibold text-[#FF5A1F]">one contractor for all of it.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.05}>
              <article className="group relative h-full overflow-hidden bg-[#0B0D0E] p-8 transition-colors duration-500 hover:bg-[#12141A]">
                <img
                  src={s.img}
                  alt=""
                  loading="lazy"
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 grayscale transition-opacity duration-700 group-hover:opacity-15"
                />
                <div className="relative">
                  <span className="mono text-[11px] tracking-[0.28em] text-[#FF5A1F] font-semibold">
                    {s.k}
                  </span>
                  <h3 className="mt-4 text-xl font-medium text-[#F1EEE7] transition-colors group-hover:text-[#FF5A1F]">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#7A7F88]">{s.body}</p>
                  <ul className="mono mt-6 space-y-1.5 border-t border-white/10 pt-4 text-[11px] tracking-wider text-[#7A7F88]">
                    {s.refs.map((r) => (
                      <li key={r} className="flex items-center gap-2">
                        <span className="h-px w-3 bg-[#FF5A1F]" />
                        {r}
                      </li>
                    ))}
                  </ul>
                  {servicePages.find((p) => p.service === s.title) && (
                    <a
                      href={`/services/${servicePages.find((p) => p.service === s.title).slug}/`}
                      className="mono mt-5 inline-block text-[11px] tracking-widest text-[#FF5A1F] uppercase hover:underline"
                    >
                      More about {s.title.split(' ')[0].toLowerCase()} work →
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ============ Featured (Light Section) ============ */
export function Featured({ onOpen }) {
  return (
    <section className="relative bg-[#F1EEE7] text-[#0B0D0E] py-24 md:py-32">
      <Container>
        <Reveal>
          <Label n="05" light>Flagship builds</Label>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <h2 className="text-3xl font-light text-[#0B0D0E] md:text-5xl lg:text-6xl tracking-tight" style={{ letterSpacing: '-0.04em' }}>
              Six projects <span className="font-semibold text-[#FF5A1F]">from the full list.</span>
            </h2>
           
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((p, i) => (
            <motion.div
              key={p.no}
              initial={{ 
                opacity: 0, 
                x: i % 2 === 0 ? -120 : 120
              }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ 
                type: 'spring', 
                stiffness: 90, 
                damping: 20, 
                mass: 0.8,
                delay: i * 0.12
              }}
            >
              <Tilt max={4}>
                <button
                  onClick={() => onOpen(p)}
                  data-cursor="view"
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#0B0D0E]/15 bg-[#0B0D0E] text-left shadow-lg transition-all duration-500"
                >
                  <div className="h-[40vh] min-h-[300px]">
                    <img
                      src={p.img}
                      srcSet={srcSet(p.img)}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      alt={`${p.name}, ${p.location}`}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] group-hover:opacity-100"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E] via-[#0B0D0E]/65 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="mono text-[11px] tracking-[0.3em] text-[#FF5A1F] uppercase font-semibold">
                          {p.no} · {p.status} · {p.type}
                        </span>
                        <h3 className="mt-2 text-2xl font-medium text-white md:text-4xl">
                          {p.name}
                        </h3>
                        {p.headline && (
                          <p className="mt-1 max-w-md text-sm leading-snug text-white/80">{p.headline}</p>
                        )}
                        <div className="relative mt-2 h-12 overflow-hidden">
                          <p className="mono absolute text-xs text-[#7A7F88] transition-transform duration-500 group-hover:-translate-y-12">
                            {p.location} · {p.scale}
                          </p>
                          <p className="mono absolute translate-y-12 text-xs text-[#FF5A1F] font-medium transition-transform duration-500 group-hover:translate-y-0 leading-relaxed">
                            SCOPE: {p.work}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/25 p-3 text-white transition-colors group-hover:bg-[#CC4410] group-hover:border-[#FF5A1F]">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </div>
                </button>
              </Tilt>
            </motion.div>
          ))}
        </div>

        <Reveal>
          <div className="mt-20 border-t border-[#0B0D0E]/15 pt-10">
            <p className="mono text-[11px] tracking-[0.28em] text-[#5A5F68] uppercase">
              Then &amp; now · Hasni Villa, Sikar
            </p>
            <h3 className="mt-3 text-2xl font-light text-[#0B0D0E] md:text-4xl" style={{ letterSpacing: '-0.03em' }}>
              From bare structure <span className="font-semibold text-[#FF5A1F]">to finished villa.</span>
            </h3>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                [IMG.hasniVilla, 'Then', 'During construction, 2019 (company brochure)'],
                [IMG.hasniVillaNow, 'Now', 'Completed: civil, structural, waterproofing, MEP and furniture by Alka'],
              ].map(([src, tag, cap]) => (
                <figure key={tag} className="overflow-hidden rounded-2xl border border-[#0B0D0E]/15 bg-[#0B0D0E]">
                  <img src={src} srcSet={srcSet(src)} sizes="(min-width: 768px) 50vw, 100vw" alt={`Hasni Villa, ${cap}`} loading="lazy" className="h-[52vh] min-h-[320px] w-full object-cover" />
                  <figcaption className="flex items-baseline gap-3 px-5 py-4">
                    <span className="mono text-[11px] font-semibold tracking-[0.25em] text-[#FF5A1F] uppercase">{tag}</span>
                    <span className="text-sm text-[#A9ADB4]">{cap}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ============ Project index ============ */
const STATUSES = ['All', 'Completed', 'In Progress'];
const TYPES = ['All', 'Residential', 'Commercial', 'Hospitality', 'Restoration'];

function Chip({
  active,
  children,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      data-cursor="hover"
      className={`mono rounded-full border px-4 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-all duration-300 ${
        active
          ? 'border-[#CC4410] bg-[#CC4410] text-white font-medium'
          : 'border-white/15 text-[#7A7F88] hover:border-white/40 hover:text-[#F1EEE7]'
      }`}
    >
      {children}
    </button>
  );
}

export function ProjectIndex({ onOpen }) {
  const [st, setSt] = useState('All');
  const [ty, setTy] = useState('All');
  const [q, setQ] = useState('');
  const [all, setAll] = useState(false);
  const FIRST = 8;

  const list = useMemo(
    () =>
      projects.filter(
        (p) =>
          (st === 'All' || p.status === st) &&
          (ty === 'All' || p.type === ty) &&
          (q === '' ||
            p.name.toLowerCase().includes(q.toLowerCase()) ||
            p.location.toLowerCase().includes(q.toLowerCase()) ||
            p.work.toLowerCase().includes(q.toLowerCase()))
      ),
    [st, ty, q]
  );
  // Newest first, so the recent Marine Drive and Nariman Point jobs lead; the rest sit behind a button.
  const ordered = useMemo(() => [...list].reverse(), [list]);
  const shown = all ? ordered : ordered.slice(0, FIRST);

  // the list changes page height; let pinned scroll sections below re-measure
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [shown.length]);

  return (
    <section id="projects" className="relative bg-[#0B0D0E] py-24 md:py-32">
      <Container>
        <Reveal>
          <Label n="06">The full record</Label>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2
              className="max-w-xl text-3xl font-light text-[#F1EEE7] md:text-5xl"
              style={{ letterSpacing: '-0.04em' }}
            >
              29 completed, <span className="font-semibold text-[#FF5A1F]">6 in progress.</span>
            </h2>
            <p className="mono text-[11px] tracking-[0.2em] text-[#7A7F88] uppercase">
              SHOWING {shown.length} OF {projects.length}
            </p>
          </div>
        </Reveal>

        {/* Filter bar + Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-y border-white/10 py-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono text-[10px] tracking-widest text-[#7A7F88] uppercase mr-2">STATUS:</span>
              {STATUSES.map((s) => (
                <Chip key={s} active={st === s} onClick={() => setSt(s)}>
                  {s}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono text-[10px] tracking-widest text-[#7A7F88] uppercase mr-2">CATEGORY:</span>
              {TYPES.map((t) => (
                <Chip key={t} active={ty === t} onClick={() => setTy(t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-72">
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects, location..."
              className="mono w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-[#F1EEE7] placeholder-[#7A7F88] outline-none transition-colors focus:border-[#FF5A1F]"
            />
          </div>
        </div>

        {/* header row */}
        <div className="mono mt-8 hidden grid-cols-12 gap-4 border-b border-white/15 pb-3 text-[10px] tracking-[0.25em] text-[#7A7F88] uppercase lg:grid">
          <span className="col-span-1">No.</span>
          <span className="col-span-3">Project</span>
          <span className="col-span-2">Location</span>
          <span className="col-span-2">Scale</span>
          <span className="col-span-4">Scope</span>
        </div>

        <ul className="divide-y divide-white/10 border-b border-white/10">
          {list.length === 0 ? (
            <li className="py-12 text-center text-sm text-[#7A7F88]">
              No projects match "{q}".
            </li>
          ) : (
            shown.map((p) => (
              <li key={p.no}>
                <button
                  onClick={() => onOpen(p)}
                  data-cursor="view"
                  className="group grid w-full grid-cols-2 gap-x-4 gap-y-1 py-5 text-left transition-colors hover:bg-white/[0.04] lg:grid-cols-12 lg:items-center px-2 rounded-lg"
                >
                  <span className="mono col-span-1 text-xs font-semibold text-[#FF5A1F]">{p.no}</span>
                  <span className="col-span-1 justify-self-end text-xs text-[#7A7F88] lg:hidden">
                    {p.status}
                  </span>
                  <span className="col-span-2 text-[15px] font-medium text-[#F1EEE7] transition-colors group-hover:text-[#FF5A1F] lg:col-span-3">
                    {p.name}
                  </span>
                  <span className="mono col-span-1 text-xs text-[#7A7F88] lg:col-span-2">
                    {p.location}
                  </span>
                  <span className="mono col-span-1 text-xs text-[#7A7F88] lg:col-span-2">
                    {p.scale}
                  </span>
                  <span className="col-span-2 text-xs text-[#7A7F88] lg:col-span-4">
                    {p.work}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>

        {ordered.length > FIRST && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => {
                setAll(!all);
                // after collapsing, jump back to the top of the list instead of leaving the reader far below it
                if (all)
                  requestAnimationFrame(() => {
                    const el = document.getElementById('projects');
                    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 20, behavior: 'instant' });
                  });
              }}
              aria-expanded={all}
              className="mono rounded-full border border-white/20 px-6 py-3 text-xs tracking-[0.2em] text-[#F1EEE7] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              {all ? 'Show fewer' : `Show all ${ordered.length} projects`}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}

/* ============ Lightbox: one project, every photo we have of it ============ */
export function Lightbox({ p, start, onClose }) {
  const [shot, setShot] = useState(0);
  const closeRef = useRef(null);
  const swipe = useRef(null);
  const pics = p ? p.imgs || (p.img ? [p.img] : []) : [];
  const many = pics.length > 1;
  const step = (d) => setShot((s) => (s + d + pics.length) % pics.length);

  // open on the photo that was clicked
  useEffect(() => setShot(Math.max(0, pics.indexOf(start))), [p, start]);

  useEffect(() => {
    if (!p) return;
    const back = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (many && e.key === 'ArrowRight') step(1);
      if (many && e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      back?.focus?.();
    };
  }, [p, onClose, many]);

  if (!p) return null;
  const facts = [
    ['Work', p.work],
    ['Scale', p.scale],
    p.client && ['Client', p.client],
    ['Year', p.year || p.status],
    ['Sector', p.type],
  ].filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 md:p-6"
      onClick={onClose}
      // Lenis smooth scroll would otherwise take the wheel and scroll the page behind
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
    >
      <div
        className="relative max-h-[94svh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-2xl bg-[#12141A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2.5 text-white transition-colors hover:bg-[#CC4410] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
        >
          <X size={18} />
        </button>

        {pics.length > 0 && (
          <div
            className="relative bg-[#0B0D0E]"
            onPointerDown={(e) => (swipe.current = e.clientX)}
            onPointerUp={(e) => {
              const dx = e.clientX - (swipe.current ?? e.clientX);
              if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              swipe.current = null;
            }}
          >
            <img
              key={pics[shot]}
              src={pics[shot] ?? pics[0]}
              alt={`${p.name}, ${p.location}, photo ${shot + 1} of ${pics.length}`}
              className="lb-photo mx-auto h-[46svh] w-full select-none object-contain md:h-[60svh]"
              draggable="false"
            />
            {many && (
              <>
                <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-[#CC4410] focus-visible:outline-2 focus-visible:outline-[#FF5A1F]">
                  <ChevronLeft size={20} />
                </button>
                <button onClick={() => step(1)} aria-label="Next photo" className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition-colors hover:bg-[#CC4410] focus-visible:outline-2 focus-visible:outline-[#FF5A1F]">
                  <ChevronRight size={20} />
                </button>
                <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2.5 py-1 text-[13px] text-white tabular-nums">
                  Photo {shot + 1} of {pics.length}
                </span>
              </>
            )}
          </div>
        )}

        {many && (
          <div className="flex gap-2 overflow-x-auto px-6 pt-4 md:px-8">
            {pics.map((src, i) => (
              <button
                key={src}
                onClick={() => setShot(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === shot}
                className={`h-16 w-24 shrink-0 overflow-hidden rounded-md transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F] ${
                  i === shot ? 'opacity-100 ring-2 ring-[#FF5A1F]' : 'opacity-50 hover:opacity-90'
                }`}
              >
                <img src={src} srcSet={srcSet(src)} sizes="96px" alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:p-8">
          <div>
            <p className={`text-sm font-medium ${p.status === 'In Progress' ? 'text-[#FF5A1F]' : 'text-[#B9BDC4]'}`}>
              {p.status === 'In Progress' ? 'Work in progress' : 'Completed'}
            </p>
            <h3 className="mt-2 text-2xl font-medium text-[#F1EEE7] md:text-4xl" style={{ letterSpacing: '-0.03em' }}>
              {p.name}
            </h3>
            {p.headline && <p className="mt-3 text-base text-[#C9CCD2]">{p.headline}</p>}
            <p className="mt-2 text-sm text-[#9A9FA8]">{p.location}</p>
            <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-block rounded-lg bg-[#CC4410] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B23A0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
            >
              Ask about similar work
            </a>
            {workUrl(p) && (
              <a
                href={workUrl(p)}
                className="inline-block rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FF5A1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
              >
                Project page
              </a>
            )}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start rounded-xl bg-[#0B0D0E] p-5">
            {facts.map(([l, v]) => (
              <div key={l} className={l === 'Work' ? 'col-span-2' : ''}>
                <dt className="text-[13px] text-[#9A9FA8]">{l}</dt>
                <dd className="mt-1 text-[15px] text-[#F1EEE7]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
