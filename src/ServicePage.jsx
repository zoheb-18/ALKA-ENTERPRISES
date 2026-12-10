import { ArrowLeft, MapPin, Phone, Clock } from 'lucide-react';
import { CONTACT, projects, services, servicePages, faq, waLink } from './data';
import { LogoMark, srcSet } from './components/ui';

/* One crawlable page per core service. Content comes only from the brochure data in data.js. */
export default function ServicePage({ slug }) {
  const page = servicePages.find((p) => p.slug === slug);
  if (!page) return null;
  const service = services.find((s) => s.title === page.service);
  const work = projects.filter((p) => page.match.test(p.work));
  const shown = work.filter((p) => p.img).slice(0, 6);
  const others = servicePages.filter((p) => p.slug !== slug);

  return (
    <div className="min-h-screen bg-[#0B0D0E] text-[#F1EEE7]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight" aria-label="Alka Enterprises home">
          <LogoMark className="h-8 w-auto" />
          ALKA
        </a>
        <a href="/#contact" className="rounded-lg bg-[#CC4410] px-4 py-2 text-sm font-medium text-white hover:bg-[#B23A0C]">
          Get a quote
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <a href="/#services" className="mono inline-flex items-center gap-2 text-xs tracking-widest text-[#7A7F88] uppercase hover:text-[#FF5A1F]">
          <ArrowLeft size={14} /> All services
        </a>
        <h1 className="mt-6 max-w-3xl text-4xl font-light leading-tight md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
          {page.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#B8BCC4]">{service?.body}</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#7A7F88]">{page.intro}</p>
        {page.summary && <p className="mt-4 max-w-2xl leading-relaxed text-[#7A7F88]">{page.summary}</p>}

        <section className="mt-16">
          <h2 className="text-2xl font-medium">
            {work.length} projects from our list
          </h2>
          {shown.length > 0 && (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <figure key={p.no} className="overflow-hidden rounded-2xl border border-white/10 bg-[#12141A]">
                  <img
                    src={p.img}
                    srcSet={srcSet(p.img)}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={`${p.name}, ${p.location}`}
                    loading="lazy"
                    className="h-52 w-full object-cover"
                  />
                  <figcaption className="p-5">
                    <p className="font-medium">{p.name}</p>
                    <p className="mono mt-1 text-xs text-[#7A7F88]">{p.location}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {work.map((p) => (
              <li key={p.no} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <span className="font-medium sm:col-span-4">{p.name}</span>
                <span className="mono text-xs text-[#7A7F88] sm:col-span-4">{p.location}</span>
                <span className="mono text-xs text-[#7A7F88] sm:col-span-2">{p.scale}</span>
                <span className="text-xs text-[#7A7F88] sm:col-span-2 sm:text-right">{p.status}</span>
              </li>
            ))}
          </ul>
        </section>

        {page.faq && (
          <section className="mt-16">
            <h2 className="text-2xl font-medium">Common questions</h2>
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {page.faq.map((i) => (
                <details key={i} className="group py-4">
                  <summary className="cursor-pointer list-none font-medium hover:text-[#FF5A1F]">
                    <h3 className="inline">{faq[i].q}</h3>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[#B8BCC4]">{faq[i].a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 grid gap-8 rounded-2xl border border-white/10 bg-[#12141A] p-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium">Talk to us about your building</h2>
            <p className="mt-3 text-[#7A7F88]">We visit the site, check the structure and give a written scope and estimate.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:+${CONTACT.phonesRaw[0]}`} className="inline-flex items-center gap-2 rounded-lg bg-[#CC4410] px-5 py-3 text-sm font-medium text-white hover:bg-[#B23A0C]">
                <Phone size={16} /> {CONTACT.phones[0]}
              </a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium hover:border-[#FF5A1F]">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="space-y-4 text-sm text-[#B8BCC4]">
            <p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-[#FF5A1F]" />{CONTACT.address}</p>
            <p className="flex items-start gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-[#FF5A1F]" />{CONTACT.hours}</p>
          </div>
        </section>

        <nav className="mt-16" aria-label="Other services">
          <h2 className="mono text-xs tracking-widest text-[#7A7F88] uppercase">Other services</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <a href={`/services/${o.slug}/`} className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm hover:border-[#FF5A1F] hover:text-[#FF5A1F]">
                  {o.h1}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-[#7A7F88]">
        © 2026 Alka Enterprises · Grant Road, Mumbai · Est. 1992
      </footer>
    </div>
  );
}
