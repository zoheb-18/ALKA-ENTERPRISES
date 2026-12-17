import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Check, X } from 'lucide-react';
import { CONTACT, IMG, cities, clients, testimonials, waLink, NAV, faq } from '../data';
import { Label, Magnetic, MoltenMesh, Reveal, CornerCrosshairs, Container, srcSet, LogoMark } from './ui';
import BackToTop from './BackToTop';

/* ============ Cities ============ */
export function Cities() {
  return (
    <section className="relative overflow-hidden bg-[#0B0D0E] py-24 md:py-32">
      <MoltenMesh opacity={0.15} />
      <Container className="relative">
        <Reveal>
          <Label n="07">Geographic reach</Label>
        </Reveal>
        <div className="mt-6 grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <h2
                className="text-3xl font-light text-[#F1EEE7] md:text-5xl lg:text-6xl"
                style={{ letterSpacing: '-0.04em' }}
              >
                Where we have worked.
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 max-w-md text-base text-[#7A7F88] leading-relaxed">
                Our office is at Grant Road, Mumbai. From there we send skilled labour,
                equipment and supervisors to sites in western and southern India.
              </p>
            </Reveal>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {cities.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.05}>
                  <div className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <span className="text-lg text-[#F1EEE7] transition-colors group-hover:text-[#FF5A1F]">
                      {c.name}
                    </span>
                    <span className="mono text-xs text-[#9A9FA8] sm:text-right">{c.known}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#12141A]">
              <div className="blueprint-grid-fine absolute inset-0 opacity-60" />
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                {/* stylised India outline */}
                <path
                  d="M22 22 L34 16 L46 20 L58 14 L70 20 L74 30 L66 38 L70 48 L62 60 L54 74 L48 90 L40 78 L32 66 L24 52 L18 38 Z"
                  fill="none"
                  stroke="rgba(241,238,231,0.25)"
                  strokeWidth="0.5"
                />
                {cities.map((c, i) =>
                  cities.slice(i + 1).map((d) => (
                    <line
                      key={c.name + d.name}
                      x1={c.x}
                      y1={c.y}
                      x2={d.x}
                      y2={d.y}
                      stroke="rgba(255,90,31,0.25)"
                      strokeWidth="0.3"
                    />
                  ))
                )}
                {cities.map((c) => (
                  <g key={c.name}>
                    <circle cx={c.x} cy={c.y} r="3.2" fill="rgba(255,90,31,0.2)">
                      <animate
                        attributeName="r"
                        values="2.4;5;2.4"
                        dur="3.6s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.5;0;0.5"
                        dur="3.6s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx={c.x} cy={c.y} r="1.2" fill="#FF5A1F" />
                    <text
                      x={c.x + 3}
                      y={c.y + 1}
                      fontSize="2.6"
                      fill="#7A7F88"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {c.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ============ Clients marquee (Dark Section - matching Section 07) ============ */
export function Clients() {
  const row = [...clients, ...clients];
  return (
    <section className="relative border-y border-white/10 bg-[#0B0D0E] py-16">
      <Container className="mb-8">
        <Label n="08">Clients we have worked for</Label>
      </Container>
      <div className="marquee-pause overflow-hidden">
        <div className="marquee-track slow flex w-max items-center">
          {row.map((c, i) => (
            <span
              key={i}
              className="px-8 text-2xl font-light whitespace-nowrap text-[#F1EEE7]/45 transition-colors duration-300 hover:text-[#FF5A1F] md:text-4xl"
              style={{ letterSpacing: '-0.03em' }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
      {testimonials.length > 0 && (
        <Container className="mt-14">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name + t.org} className="flex flex-col rounded-2xl border border-white/10 bg-[#12141A] p-7">
                <span aria-hidden className="text-5xl leading-none text-[#FF5A1F]">“</span>
                <blockquote className="mt-2 flex-1 text-base leading-relaxed text-[#F1EEE7]">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-sm font-medium text-[#F1EEE7]">{t.name}</p>
                  <p className="mono mt-1 text-[11px] tracking-wider text-[#7A7F88]">
                    {t.role}, {t.org}
                    {t.project ? ` · ${t.project}` : ''}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      )}
    </section>
  );
}

/* ============ About / Built on Site (Reference Section 09) ============ */
export function DesignBuild() {
  return (
    <section id="about" className="relative bg-[#F1EEE7] text-[#0B0D0E] py-24 md:py-32 overflow-hidden">
      <CornerCrosshairs light />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Image side */}
          <div className="relative lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#0B0D0E]/15 shadow-2xl">
                <img
                  src={IMG.hasniVillaSite}
                  srcSet={srcSet(IMG.hasniVillaSite)}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  alt="Hasni Villa in Sikar, Rajasthan, under construction by Alka Enterprises"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Overlay floating badge */}
                <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/15 bg-[#0B0D0E]/90 p-5 text-white backdrop-blur-md shadow-2xl">
                  <div className="mono text-[10px] tracking-widest text-[#FF5A1F] uppercase mb-1">
                    OWN LABOUR &amp; SUPERVISION
                  </div>
                  <p className="text-sm font-light text-white/90">
                    Our engineers have run our sites since 1992.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Content side */}
          <div className="lg:col-span-7">
            <Reveal>
              <Label n="09" light>About Alka Enterprises</Label>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                className="mt-6 text-4xl font-light text-[#0B0D0E] md:text-6xl lg:text-7xl leading-[1.05]"
                style={{ letterSpacing: '-0.04em' }}
              >
                On site<br />
                <span className="font-semibold text-[#FF5A1F]">since 1992.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-[#4A4F58] md:text-lg">
                Alka Enterprises is a civil contractor based at Grant Road, Mumbai.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5A5F68]">
                We use our own supervisors and our own skilled workers, and we build to IS code. On a high-rise RCC frame or an occupied heritage building, one team is responsible from foundation to finish.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mono mt-8 grid grid-cols-2 gap-4 border-t border-[#0B0D0E]/15 pt-6 text-xs text-[#5A5F68]">
                <div>
                  <span className="block font-semibold text-[#0B0D0E] uppercase">EXECUTION</span>
                  <span className="mt-1 block">In-house supervision and BOQ</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#0B0D0E] uppercase">QUALITY CONTROL</span>
                  <span className="mt-1 block">Third-party lab testing</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnetic
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#CC4410] px-7 py-3 text-sm font-medium text-white transition-all hover:bg-[#B23A0C]"
                >
                  Talk to us →
                </Magnetic>
                <a
                  href="#services"
                  className="mono text-xs tracking-wider text-[#5A5F68] underline underline-offset-4 hover:text-[#FF5A1F] transition-colors"
                >
                  See our services →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ============ Scope cards (horizontal scroll) ============ */
export function Scope() {
  const cards = [
    {
      t: 'Consultation and survey',
      d: 'Site visit, structural condition survey and a written scope with indicative rates. Most housing societies start here.',
      pts: ['Structural condition survey', 'Scope & method note', 'Indicative budget range'],
    },
    {
      t: 'Structural and civil package',
      d: 'RCC, strengthening, waterproofing, plaster and paint, done as one civil package with a fixed scope.',
      pts: ['RCC & structural repair', 'Waterproofing systems', 'External finishing'],
    },
    {
      t: 'Full turnkey fit-out',
      d: 'Civil, electrical, plumbing, furniture and fire alarm work under one contract, as at ITC Grand Chola.',
      pts: ['Single contract', 'Coordinated MEP + FAS', 'Handover with as-builts'],
    },
  ];
  return (
    <section className="relative bg-[#0B0D0E] py-24 md:py-32">
      <Container>
        <Reveal>
          <Label n="10">Ways to hire us</Label>
        </Reveal>
        <p className="mono mt-4 max-w-xl text-xs tracking-wider text-[#7A7F88]">
          We don't publish fixed prices. We survey each site and give an estimate after the visit. You can hire us in one of three ways.
        </p>
      </Container>
      <div className="mt-10 overflow-x-auto hide-scroll">
        <div className="grid w-full gap-4 md:gap-5 px-6 md:px-12 lg:px-16 grid-cols-1 md:grid-cols-2 lg:flex lg:w-max lg:overflow-x-auto">
          {cards.map((c, i) => (
            <div
              key={c.t}
              className="group rounded-2xl border border-white/10 bg-[#12141A] p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#FF5A1F]/50 lg:w-[30vw] lg:shrink-0 md:p-8"
            >
              <span className="mono text-[11px] tracking-[0.28em] text-[#FF5A1F] font-semibold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-xl font-medium text-[#F1EEE7] md:text-2xl">{c.t}</h3>
              <p className="mt-3 text-sm text-[#7A7F88] leading-relaxed">{c.d}</p>
              <ul className="mono mt-6 space-y-2 border-t border-white/10 pt-5 text-[10px] md:text-[11px] tracking-wider text-[#7A7F88]">
                {c.pts.map((p) => (
                  <li key={p}>· {p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
export function Faq() {
  return (
    <section id="faq" className="relative bg-[#0B0D0E] py-24 md:py-32">
      <Container>
        <Reveal>
          <Label n="12">Common questions</Label>
        </Reveal>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg text-[#F1EEE7] md:text-xl">
                <h3 className="font-normal">{f.q}</h3>
                <span className="mono shrink-0 text-[#FF5A1F] transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9AA0A8] md:text-base">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ============ Spotlight ============ */
export function Spotlight() {
  return (
    <section className="relative h-[85svh] min-h-[520px] overflow-hidden">
      <img
        src={IMG.itcNight}
        alt="ITC Hotel Grand Chola, Chennai: interior and exterior finishing package"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E] via-[#0B0D0E]/60 to-[#0B0D0E]/30" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 md:px-12 lg:px-16">
        <Reveal>
          <Label n="11">Largest project</Label>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            className="mt-4 max-w-2xl text-4xl font-light text-white md:text-6xl lg:text-7xl"
            style={{ letterSpacing: '-0.045em' }}
          >
            ITC Hotel <span className="font-semibold text-[#FF5A1F]">Grand Chola</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 md:grid-cols-4">
          {[
            ['Built-up area', '2,50,000', 'sq.ft'],
            ['Scope', 'Turnkey', 'civil + MEP'],
            ['Completed', '2013', ''],
            ['Client', 'ITC Hotels', ''],
          ].map(([l, v, s]) => (
            <Reveal key={l}>
              <div>
                <p className="mono text-[10px] tracking-[0.25em] text-[#7A7F88] uppercase">
                  {l}
                </p>
                <p className="mono mt-2 text-2xl text-white md:text-3xl">
                  {v} <span className="text-sm text-[#FF5A1F]">{s}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Form field (label + control + error) ============ */
function Field({ label, error, children }) {
  return (
    <div>
      <label className="block">
        <span className="mono mb-2 block text-[10px] tracking-[0.25em] text-[#7A7F88] uppercase">
          {label}
        </span>
        {children}
      </label>
      {error && <p className="mt-1 text-xs text-[#D43D6F]">{error}</p>}
    </div>
  );
}

/* ============ Contact / Final CTA ============ */
export function Contact() {
  const [f, setF] = useState({ name: '', phone: '', type: 'Structural / RCC', msg: '' });
  const [err, setErr] = useState({});
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const submit = (e) => {
    e.preventDefault();
    const n = {};
    if (f.name.trim().length < 2) n.name = 'Please enter your name';
    if (!/^[\d+\s-]{8,15}$/.test(f.phone.trim())) n.phone = 'Enter a valid phone number';
    if (f.msg.trim().length < 8) n.msg = 'Tell us a little about the project';
    setErr(n);
    if (Object.keys(n).length) return;
    const text = encodeURIComponent(
      `New enquiry\nName: ${f.name.trim()}\nPhone: ${f.phone.trim()}\nProject type: ${f.type}\n${f.msg.trim()}`
    );
    window.open(`https://wa.me/${CONTACT.phonesRaw[0]}?text=${text}`, '_blank', 'noopener,noreferrer');
    setF({ name: '', phone: '', type: 'Structural / RCC', msg: '' });
    setToast(true);
  };

  const inp =
    'w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F1EEE7] placeholder-[#7A7F88] outline-none transition-colors focus:border-[#FF5A1F]';

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0B0D0E] py-24 md:py-32">
      <MoltenMesh opacity={0.2} />
      <Container className="relative">
        <Reveal>
          <Label n="13">Start a conversation</Label>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            className="mt-4 max-w-3xl text-4xl font-light text-[#F1EEE7] md:text-6xl lg:text-7xl leading-[1.08]"
            style={{ letterSpacing: '-0.045em' }}
          >
            Tell us about<br />
            <span className="font-semibold text-[#FF5A1F]">your project.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {/* details */}
          <div className="space-y-8">
            <div className="space-y-3">
              {CONTACT.phones.map((p, i) => (
                <a
                  key={p}
                  href={`tel:+${CONTACT.phonesRaw[i]}`}
                  data-cursor="hover"
                  className="group flex items-center gap-4 border-b border-white/10 pb-3 text-lg text-[#F1EEE7] transition-colors hover:text-[#FF5A1F]"
                >
                  <Phone size={18} className="text-[#FF5A1F]" />
                  <span className="mono">{p}</span>
                </a>
              ))}
              <a
                href={`mailto:${CONTACT.email}`}
                data-cursor="hover"
                className="group flex items-center gap-4 border-b border-white/10 pb-3 break-all text-[#F1EEE7] transition-colors hover:text-[#FF5A1F]"
              >
                <Mail size={18} className="shrink-0 text-[#FF5A1F]" />
                <span className="mono text-sm">{CONTACT.email}</span>
              </a>
              <div className="flex items-start gap-4 pt-1">
                <MapPin size={18} className="mt-1 shrink-0 text-[#FF5A1F]" />
                <p className="text-sm leading-relaxed text-[#7A7F88]">{CONTACT.address}</p>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={18} className="mt-0.5 shrink-0 text-[#FF5A1F]" />
                <p className="text-sm leading-relaxed text-[#7A7F88]">{CONTACT.hours}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Magnetic
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#CC4410] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#B23A0C]"
              >
                <MessageCircle size={16} /> Chat on WhatsApp →
              </Magnetic>
              <Magnetic
                href={`tel:+${CONTACT.phonesRaw[0]}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
              >
                <Phone size={16} /> Call now
              </Magnetic>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Alka Enterprises office location"
                src={`https://www.google.com/maps?q=${CONTACT.mapQuery}&output=embed`}
                className="h-64 w-full grayscale-[0.6]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* form */}
          <div className="liquid-glass rounded-2xl border border-white/15 p-7 md:p-9">
            <form onSubmit={submit} noValidate className="space-y-5">
                <Field label="Name" error={err.name}>
                  <input
                    className={inp}
                    value={f.name}
                    onChange={(e) => setF({ ...f, name: e.target.value })}
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Phone" error={err.phone}>
                  <input
                    className={inp}
                    value={f.phone}
                    inputMode="tel"
                    onChange={(e) => setF({ ...f, phone: e.target.value })}
                    placeholder="+91 ..."
                  />
                </Field>
                <Field label="Project type">
                  <select
                    className={inp}
                    value={f.type}
                    onChange={(e) => setF({ ...f, type: e.target.value })}
                  >
                    {[
                      'Structural / RCC',
                      'Waterproofing & Restoration',
                      'Turnkey Fit-Out',
                      'Society Redevelopment / Repair',
                      'Interior & Finishing',
                      'Other',
                    ].map((o) => (
                      <option key={o} className="bg-[#12141A]">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Message" error={err.msg}>
                  <textarea
                    rows={4}
                    className={inp}
                    value={f.msg}
                    onChange={(e) => setF({ ...f, msg: e.target.value })}
                    placeholder="Location, size, and what you need done."
                  />
                </Field>
                <button
                  type="submit"
                  data-cursor="hover"
                  className="w-full rounded-lg bg-[#CC4410] px-6 py-3.5 font-medium text-white transition-all duration-300 hover:bg-[#B23A0C]"
                >
                  Send Enquiry →
                </button>
              </form>
          </div>
        </div>

        {toast && (
          <div className="toast-in fixed inset-x-0 bottom-24 z-[150] flex justify-center px-4 md:inset-x-auto md:bottom-8 md:right-8 md:justify-end md:px-0">
            <div
              role="status"
              className="liquid-glass flex w-full max-w-sm items-center gap-3 rounded-xl border border-white/15 px-4 py-3 shadow-2xl"
            >
              <Check size={18} className="shrink-0 text-[#FF5A1F]" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#F1EEE7]">Enquiry ready to send</p>
                <p className="text-xs text-[#7A7F88]">
                  WhatsApp opened with your details. Didn't open? Call us on {CONTACT.phones[0]}.
                </p>
              </div>
              <button
                onClick={() => setToast(false)}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-md p-1 text-[#7A7F88] transition-colors hover:text-[#F1EEE7]"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

/* ============ Footer ============ */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0D0E] py-12">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-3 text-3xl font-semibold tracking-tight text-[#F1EEE7]">
              <LogoMark className="h-10 w-auto" />
              ALKA
            </p>
            <p className="mono mt-2 text-[11px] tracking-[0.25em] text-[#7A7F88] uppercase">
              Enterprises · Est. 1992 · Mumbai
            </p>
            <p className="mt-3 text-[13px] text-[#9A9FA8]">
              Engineers &amp; contractors, founded by {CONTACT.founder} in 1992. GSTIN {CONTACT.gstin}
            </p>
          </div>
          <nav className="flex flex-wrap gap-6">
            {NAV.map(([l, h]) => (
              <a
                key={l}
                href={h}
                className="text-xs uppercase tracking-wider text-[#7A7F88] transition-colors hover:text-[#FF5A1F]"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
        <div className="mono mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-[#7A7F88]">
          <p>
            © {new Date().getFullYear()} Alka Enterprises. Civil &amp; structural contractors,
            Mumbai. All rights reserved.
            <br />
            Project photos come from our company brochure, retouched with AI tools for light and clarity. The buildings are unchanged.
            <br />
            Alka Enterprises at Dinath Building, Grant Road (E) is not connected with other businesses of the same name.
          </p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}

/* ============ Sticky mobile CTA ============ */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-1.5 border-t border-white/10 bg-[#0B0D0E]/95 p-1 backdrop-blur md:hidden">
      <a
        href={`tel:+${CONTACT.phonesRaw[0]}`}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 py-3 text-sm text-white"
      >
        <Phone size={15} /> Call
      </a>
      <a
        href={waLink()}
        target="_blank"
        rel="noreferrer"
        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#CC4410] py-3 text-sm font-medium text-white"
      >
        <MessageCircle size={15} /> WhatsApp
      </a>
    </div>
  );
}
