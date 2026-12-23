import { ArrowLeft, MapPin, Phone, Clock } from 'lucide-react';
import { CONTACT, servicePages, waLink } from '../data';
import { Logo } from './brand';
import MobileBar from './MobileBar';

const link = 'transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember';

/* Shared frame for every page except the home page: header, back link, contact block, footer.
   vite.seo.js paints a static copy of the header and first lines (pageShell); keep the classes in step. */
export default function PageFrame({ back = ['/', 'Home'], children, cta = 'Talk to us about your building' }) {
  return (
    <div className="min-h-screen bg-site text-concrete">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className={`flex items-center ${link}`} aria-label="Alka Enterprises home">
          <Logo className="h-8 w-auto sm:h-10" />
        </a>
        <nav className="flex items-center gap-5 text-sm" aria-label="Main">
          <a href="/work/" className={`hidden text-soft sm:inline ${link}`}>Projects</a>
          <a href="/about/" className={`hidden text-soft sm:inline ${link}`}>About</a>
          <a href="/guides/" className={`hidden text-soft sm:inline ${link}`}>Guides</a>
          <a href="/#contact" className="rounded-lg bg-cta px-4 py-2 font-medium text-white hover:bg-cta-deep active:bg-cta-deep active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember">
            Get a quote
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <a href={back[0]} className={`inline-flex items-center gap-2 text-sm text-muted ${link}`}>
          <ArrowLeft size={14} aria-hidden="true" /> {back[1]}
        </a>
        {children}

        <section className="mt-20 grid gap-8 rounded-2xl border border-white/10 bg-site-2 p-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium">{cta}</h2>
            <p className="mt-3 text-muted">The site visit is free. We check the structure and give a written scope and estimate.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:+${CONTACT.phonesRaw[0]}`} className="inline-flex items-center gap-2 rounded-lg bg-cta px-5 py-3 text-sm font-medium text-white hover:bg-cta-deep active:bg-cta-deep active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember">
                <Phone size={16} aria-hidden="true" /> {CONTACT.phones[0]}
              </a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium hover:border-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="space-y-4 text-sm text-soft">
            <p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />{CONTACT.address}</p>
            <p className="flex items-start gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />{CONTACT.hours}</p>
            <p>Email <a href={`mailto:${CONTACT.email}`} className={`underline underline-offset-4 ${link}`}>{CONTACT.email}</a></p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 pt-10 pb-24 text-sm text-muted md:pb-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          <div>
            <Logo className="h-9 w-auto" />
            <p className="mt-3 text-[13px]">Engineers &amp; contractors, founded by {CONTACT.founder} in 1992. GSTIN {CONTACT.gstin}</p>
          </div>
          <nav aria-label="Services">
            <h2 className="text-concrete">Services</h2>
            <ul className="mt-3 space-y-2">
              {servicePages.map((s) => (
                <li key={s.slug}><a href={`/services/${s.slug}/`} className={link}>{s.h1}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="text-concrete">Company</h2>
            <ul className="mt-3 space-y-2">
              <li><a href="/" className={link}>Home</a></li>
              <li><a href="/work/" className={link}>All projects</a></li>
              <li><a href="/about/" className={link}>About Alka Enterprises</a></li>
              <li><a href="/guides/" className={link}>Guides</a></li>
              <li><a href="/housing-societies/" className={link}>Housing societies</a></li>
              <li><a href="/south-mumbai/" className={link}>South Mumbai</a></li>
              <li><a href="/#contact" className={link}>Contact</a></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-[13px]">
          © {new Date().getFullYear()} Alka Enterprises, Grant Road, Mumbai.
        </p>
      </footer>
      <MobileBar />
    </div>
  );
}
