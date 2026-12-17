import { useEffect, useState } from 'react';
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

  /* lock scroll behind lightbox */
  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
  }, [active]);

  return (
    <div className="relative bg-[#0B0D0E]">
      <Cursor />
      <main>
        <Hero />
        <Ticker />
        <Stats />
        <Triple onOpen={open} />
        <PinnedGallery onOpen={open} />
        <Services />
        <Featured onOpen={open} />
        <ProjectIndex onOpen={open} />
        <Cities />
        <Clients />
        <DesignBuild />
        <Scope />
        <Spotlight />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <div className="h-16 md:hidden" />
      <MobileBar />
      <Lightbox p={active?.p} start={active?.img} onClose={() => setActive(null)} />
    </div>
  );
}
