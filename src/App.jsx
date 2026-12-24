import { useEffect, useLayoutEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Cursor from './components/Cursor';
import { Ticker, Stats, Triple, PinnedGallery } from './components/SectionsA';
import { Services, Featured, ProjectIndex, Lightbox } from './components/SectionsB';
import {
  Cities,
  Clients,
  DesignBuild,
  Scope,
  Spotlight,
  Faq,
  Contact,
  Footer,
  MobileBar,
} from './components/SectionsC';
import { useReducedMotion } from './components/ui';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rm = useReducedMotion();
  // { p: project, img: the photo that was clicked }
  const [active, setActive] = useState(null);
  const open = (p, img) => p && setActive({ p, img });

  /* Lenis smooth scroll driving ScrollTrigger */
  useEffect(() => {
    if (rm) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const anchor = (e) => {
      const a = e.target?.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      let el;
      try {
        el = document.querySelector(id);
      } catch {
        return;
      }
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -20 });
    };
    document.addEventListener('click', anchor);

    return () => {
      document.removeEventListener('click', anchor);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [rm]);

  /* pause ambient animation when tab hidden */
  useEffect(() => {
    const on = () => {
      document.body.style.animationPlayState = document.hidden ? 'paused' : 'running';
      document.documentElement.classList.toggle('is-hidden', document.hidden);
    };
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);

  /* lock the page behind the lightbox: no scrolling (html, since html sets its own overflow)
     and no keyboard focus (inert), so the dialog really is modal. Layout effect: inert must be
     lifted before the lightbox's cleanup hands focus back to the photo that opened it. */
  useLayoutEffect(() => {
    document.documentElement.style.overflow = active ? 'hidden' : '';
    for (const el of document.querySelectorAll('#root main, #root footer')) el.inert = !!active;
  }, [active]);

  const below = [
    <Ticker key="ticker" />,
    <Stats key="stats" />,
    <Triple key="triple" onOpen={open} />,
    <PinnedGallery key="gallery" onOpen={open} />,
    <Services key="services" />,
    <Featured key="featured" onOpen={open} />,
    <ProjectIndex key="index" onOpen={open} />,
    <Cities key="cities" />,
    <Clients key="clients" />,
    <DesignBuild key="design" />,
    <Scope key="scope" />,
    <Spotlight key="spotlight" />,
    <Faq key="faq" />,
    <Contact key="contact" />,
  ];

  /* Mount the sections one at a time after the hero: laying out the whole page in one go froze
     phones for over a second. A link to a section (/#contact) needs the full page at once. */
  const [shown, setShown] = useState(window.location.hash ? Infinity : 0);
  useEffect(() => {
    if (shown > below.length) return;
    const t = setTimeout(() => setShown(shown + 1), 30);
    return () => clearTimeout(t);
  }, [shown, below.length]);
  // the browser looked for the section before React drew it, so scroll there ourselves
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <div className="relative bg-[#0B0D0E]">
      <Cursor />
      <main>
        <Hero />
        {below.slice(0, shown)}
      </main>
      {shown > below.length && <Footer />}
      <div className="h-16 md:hidden" />
      <MobileBar />
      <Lightbox p={active?.p} start={active?.img} onClose={() => setActive(null)} />
    </div>
  );
}
