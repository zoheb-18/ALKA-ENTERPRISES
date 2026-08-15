import { useEffect, useMemo, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { featured, projects, services } from '../data';
import { Label, Reveal, Tilt, Container } from './ui';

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
            Six disciplines, one contract,<br />
            <span className="font-semibold text-[#FF5A1F]">one point of accountability.</span>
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
                      alt={`${p.name}, ${p.location}`}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] group-hover:opacity-100"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E] via-[#0B0D0E]/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="mono text-[11px] tracking-[0.3em] text-[#FF5A1F] uppercase font-semibold">
                          {p.no} · {p.status} · {p.type}
                        </span>
                        <h3 className="mt-2 text-2xl font-medium text-white md:text-4xl">
                          {p.name}
                        </h3>
                        <div className="relative mt-2 h-12 overflow-hidden">
                          <p className="mono absolute text-xs text-[#7A7F88] transition-transform duration-500 group-hover:-translate-y-12">
                            {p.location} — {p.scale}
                          </p>
                          <p className="mono absolute translate-y-12 text-xs text-[#FF5A1F] font-medium transition-transform duration-500 group-hover:translate-y-0 leading-relaxed">
                            VALUATION: {p.value} · {p.work}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/25 p-3 text-white transition-colors group-hover:bg-[#FF5A1F] group-hover:border-[#FF5A1F]">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </div>
                </button>
              </Tilt>
            </motion.div>
          ))}
        </div>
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
          ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white font-medium'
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
              28 completed. <span className="font-semibold text-[#FF5A1F]">6 live on site.</span>
            </h2>
            <p className="mono text-[11px] tracking-[0.2em] text-[#7A7F88] uppercase">
              RECORD INDEX: {String(list.length).padStart(2, '0')} / {projects.length}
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
          <span className="col-span-1">Value</span>
          <span className="col-span-3">Scope</span>
        </div>

        <ul className="divide-y divide-white/10 border-b border-white/10">
          {list.length === 0 ? (
            <li className="py-12 text-center text-sm text-[#7A7F88]">
              No projects matching query "{q}".
            </li>
          ) : (
            list.map((p) => (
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
                  <span className="mono col-span-1 text-xs text-[#E8A000] lg:col-span-1 font-medium">
                    {p.value}
                  </span>
                  <span className="col-span-2 text-xs text-[#7A7F88] lg:col-span-3">
                    {p.work}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </Container>
    </section>
  );
}

/* ============ Lightbox ============ */
export function Lightbox({ p, onClose }) {
  useEffect(() => {
    if (!p) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [p, onClose]);

  if (!p) return null;
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#12141A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 rounded-full bg-black/70 p-2 text-white transition-colors hover:bg-[#FF5A1F]"
        >
          <X size={18} />
        </button>
        <img
          src={p.img}
          alt={`${p.name}, ${p.location}`}
          className="h-64 w-full object-cover md:h-80"
        />
        <div className="p-6 md:p-8">
          <div className="mono flex items-center justify-between text-[11px] tracking-[0.3em] text-[#FF5A1F] font-semibold">
            <span>{p.no} · {p.status.toUpperCase()} · {p.type.toUpperCase()}</span>
            <span>SPEC-REF: ALKA-{p.no}</span>
          </div>
          <h3 className="mt-3 text-2xl font-medium text-[#F1EEE7] md:text-3xl">{p.name}</h3>
          <p className="mono mt-1 text-sm text-[#7A7F88]">{p.location}</p>
          
          <dl className="mono mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-sm md:grid-cols-3">
            <div>
              <dt className="text-[10px] tracking-[0.25em] text-[#7A7F88] uppercase">Scale</dt>
              <dd className="mt-1 text-[#F1EEE7]">{p.scale}</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.25em] text-[#7A7F88] uppercase">Value</dt>
              <dd className="mt-1 text-[#E8A000] font-medium">{p.value}</dd>
            </div>
            <div className="col-span-2 md:col-span-1">
              <dt className="text-[10px] tracking-[0.25em] text-[#7A7F88] uppercase">Scope</dt>
              <dd className="mt-1 text-[#F1EEE7]">{p.work}</dd>
            </div>
          </dl>

          {/* Technical Compliance Notes */}
          <div className="mono mt-6 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-xs text-[#7A7F88]">
            <span className="text-[#FF5A1F] font-semibold uppercase block mb-1">CONTRACTOR SPECIFICATIONS & COMPLIANCE</span>
            <p>• Executed under direct Alka Enterprises site management & in-house technical supervision.</p>
            <p>• Materials and RCC work tested via third-party certified testing laboratories to IS Code standard.</p>
          </div>

          <a
            href="#contact"
            onClick={onClose}
            className="mt-8 inline-block rounded-lg bg-[#FF5A1F] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#e04c15]"
          >
            Enquire about similar work →
          </a>
        </div>
      </div>
    </div>
  );
}
