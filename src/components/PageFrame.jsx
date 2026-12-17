import { ArrowLeft, MapPin, Phone, Clock } from 'lucide-react';
import { CONTACT, servicePages, waLink } from '../data';
import { LogoMark } from './brand';
import MobileBar from './MobileBar';

const link = 'transition-colors hover:text-[#FF5A1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]';

/* Shared frame for every page except the home page: header, back link, contact block, footer.
   vite.seo.js paints a static copy of the header and first lines (pageShell); keep the classes in step. */
export default function PageFrame({ back = ['/', 'Home'], children, cta = 'Talk to us about your building' }) {
  return (
    <div className="min-h-screen bg-[#0B0D0E] text-[#F1EEE7]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className={`flex items-center gap-2.5 text-2xl font-semibold tracking-tight ${link}`} aria-label="Alka Enterprises home">
          <LogoMark className="h-8 w-auto" />
          ALKA
        </a>
        <nav className="flex items-center gap-5 text-sm" aria-label="Main">
          <a href="/work/" className={`hidden text-[#B8BCC4] sm:inline ${link}`}>Projects</a>
          <a href="/about/" className={`hidden text-[#B8BCC4] sm:inline ${link}`}>About</a>
          <a href="/#contact" className="rounded-lg bg-[#CC4410] px-4 py-2 font-medium text-white hover:bg-[#B23A0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]">
            Get a quote
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <a href={back[0]} className={`inline-flex items-center gap-2 text-sm text-[#9A9FA8] ${link}`}>
          <ArrowLeft size={14} aria-hidden="true" /> {back[1]}
        </a>
        {children}

        <section className="mt-20 grid gap-8 rounded-2xl border border-white/10 bg-[#12141A] p-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium">{cta}</h2>
            <p className="mt-3 text-[#9A9FA8]">We visit the site, check the structure and give a written scope and estimate.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:+${CONTACT.phonesRaw[0]}`} className="inline-flex items-center gap-2 rounded-lg bg-[#CC4410] px-5 py-3 text-sm font-medium text-white hover:bg-[#B23A0C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]">
                <Phone size={16} aria-hidden="true" /> {CONTACT.phones[0]}
              </a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium hover:border-[#FF5A1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="space-y-4 text-sm text-[#B8BCC4]">
            <p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-[#FF5A1F]" aria-hidden="true" />{CONTACT.address}</p>
            <p className="flex items-start gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-[#FF5A1F]" aria-hidden="true" />{CONTACT.hours}</p>
            <p>Email <a href={`mailto:${CONTACT.email}`} className={`underline underline-offset-4 ${link}`}>{CONTACT.email}</a></p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 pt-10 pb-24 text-sm text-[#9A9FA8] md:pb-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2.5 text-xl font-semibold text-[#F1EEE7]"><LogoMark className="h-7 w-auto" />ALKA</p>
            <p className="mt-3 text-[13px]">Engineers &amp; contractors, founded by {CONTACT.founder} in 1992. GSTIN {CONTACT.gstin}</p>
          </div>
          <nav aria-label="Services">
            <h2 className="text-[#F1EEE7]">Services</h2>
            <ul className="mt-3 space-y-2">
              {servicePages.map((s) => (
                <li key={s.slug}><a href={`/services/${s.slug}/`} className={link}>{s.h1}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="text-[#F1EEE7]">Company</h2>
            <ul className="mt-3 space-y-2">
              <li><a href="/" className={link}>Home</a></li>
              <li><a href="/work/" className={link}>All projects</a></li>
              <li><a href="/about/" className={link}>About Alka Enterprises</a></li>
              <li><a href="/#contact" className={link}>Contact</a></li>
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-[13px]">
          © {new Date().getFullYear()} Alka Enterprises, Grant Road, Mumbai. Project photos come from our company brochure, retouched with AI tools for light and clarity. The buildings are unchanged.
        </p>
      </footer>
      <MobileBar />
    </div>
  );
}
