import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { IMG, waLink, CONTACT, NAV } from '../data';
import { AnimatedHeading, FadeIn, LogoMark, Magnetic, useReducedMotion } from './ui';

// Tall screens (phones) get a portrait cut of the footage, so it is not a stretched slice of the wide one.
const PORTRAIT = typeof window !== 'undefined' && window.matchMedia('(max-aspect-ratio: 1/1)').matches;
const HERO_VIDEO = PORTRAIT ? IMG.heroVideoMobile : IMG.heroVideo;
const HERO_POSTER = PORTRAIT ? IMG.heroPosterMobile : IMG.heroPoster;

export default function Hero() {
  const rm = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const gridRef = useRef(null);
  const secRef = useRef(null);
  const menuRef = useRef(null);
  const videoRef = useRef(null);
  const fallbackRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  // iOS Low Power Mode blocks autoplay and draws its own play button on the video,
  // so the video only becomes visible once it is really playing; until then the poster shows.
  const [playing, setPlaying] = useState(false);
  // When autoplay is refused, Safari/iOS still plays an MP4 inside <img> like a GIF:
  // looping, silent, no play button, even in Low Power Mode. Other browsers fire onError and keep the poster.
  const [imgFallback, setImgFallback] = useState(false);
  const [imgPlaying, setImgPlaying] = useState(false);
  const showVideo = playing && !videoFailed && !imgFallback;
  const showImgVideo = imgFallback && imgPlaying;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
    };
  }, [open]);

  /* Muted autoplay without any user interaction.
     iOS Safari rejects play() with NotAllowedError and permanently flags the
     element as "user gesture required" if play() is called before the media
     has loaded — the old code did exactly that (play() on readyState 0), so
     only a tap ever started the video. Here play() is only ever attempted
     once the media is ready (loadedmetadata/canplay/...), and on rejection
     the video is reloaded to re-arm the muted autoplay policy. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Every engine needs this exact state for silent autoplay.
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.autoplay = true;
    v.loop = true;
    v.preload = 'auto';

    let disposed = false;
    let retryTimer = null;
    let attempts = 0;
    const MAX_ATTEMPTS = 15;

    const attemptPlay = async () => {
      if (disposed) return;
      // Already playing — nothing to do (avoids duplicate play() calls).
      if (!v.paused && v.readyState >= 3) return;
      if (document.visibilityState !== 'visible') return;

      // Re-assert mute/playsinline right before every attempt.
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');

      try {
        await v.play();
        if (disposed) return;
        attempts = 0;
      } catch (err) {
        if (disposed) return;
        // Autoplay refused by policy (iOS Low Power Mode etc.): switch to the <img> fallback.
        if (err?.name === 'NotAllowedError') {
          fallbackRef.current = true;
          setImgFallback(true);
          return;
        }
        attempts += 1;
        if (attempts > MAX_ATTEMPTS) return;

        // iOS Safari keeps a rejected element flagged "user gesture
        // required" until its media is reloaded. Reload + retry re-arms
        // the muted autoplay policy so the next canplay/loadedmetadata wins.
        if (v.readyState < 2 || err?.name === 'NotAllowedError' || err?.name === 'AbortError') {
          try {
            v.load();
          } catch (e) {
            /* ignore */
          }
        }

        clearTimeout(retryTimer);
        retryTimer = setTimeout(attemptPlay, Math.min(1500, 200 * attempts));
      }
    };

    const onReady = () => {
      if (!disposed) attemptPlay();
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') attemptPlay();
    };
    const onPause = () => {
      if (disposed) return;
      if (document.visibilityState !== 'visible') return;
      if (v.ended) v.currentTime = 0;
      if (v.readyState >= 2) attemptPlay();
    };

    v.addEventListener('loadedmetadata', onReady);
    v.addEventListener('loadeddata', onReady);
    v.addEventListener('canplay', onReady);
    v.addEventListener('canplaythrough', onReady);
    v.addEventListener('pause', onPause);
    document.addEventListener('visibilitychange', onVisible);
    // Fallback when the browser blocks autoplay (iOS Low Power Mode, data saver):
    // play() inside a tap is allowed. iOS only counts touchend/click as a gesture,
    // and play() must be called synchronously in the handler, whatever the readyState.
    const onGesture = () => {
      if (disposed || fallbackRef.current || !v.paused) return;
      v.muted = true;
      v.play().catch(() => {});
    };
    const gestureEvents = ['touchend', 'click', 'pointerup', 'keydown'];
    gestureEvents.forEach((e) => document.addEventListener(e, onGesture, { passive: true }));

    // Only start playback from a media-lifecycle event — never synchronously
    // before the source is ready, and never from a touch/click/pointer event.
    if (v.readyState >= 2) attemptPlay();

    return () => {
      disposed = true;
      clearTimeout(retryTimer);
      v.removeEventListener('loadedmetadata', onReady);
      v.removeEventListener('loadeddata', onReady);
      v.removeEventListener('canplay', onReady);
      v.removeEventListener('canplaythrough', onReady);
      v.removeEventListener('pause', onPause);
      document.removeEventListener('visibilitychange', onVisible);
      gestureEvents.forEach((e) => document.removeEventListener(e, onGesture));
    };
  }, [rm]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // the grid drifts with the mouse; written straight to the style so the hero does not re-render
  const onMove = (e) => {
    if (rm || !gridRef.current) return;
    const r = secRef.current.getBoundingClientRect();
    const x = (e.clientX - r.width / 2) / r.width;
    const y = (e.clientY - r.height / 2) / r.height;
    gridRef.current.style.transform = `translate3d(${x * -18}px, ${y * -12}px, 0)`;
  };

  return (
    <div
      ref={secRef}
      onMouseMove={onMove}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
      id="top"
    >
      {/* raw video background — video stays mounted, only visibility changes */}
      <img
        src={HERO_POSTER}
        fetchPriority="high"
        alt="Aerial night view of a city skyline"
        className="absolute inset-0 h-full w-full object-cover"
        // always visible underneath: if the video or its <img> fallback paints nothing
        // (iOS Low Power Mode), visitors still see the photo, never a blank hero
      />
      {imgFallback && (
        <img
          src={HERO_VIDEO}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover max-md:object-[50%_35%]"
          onLoad={() => setImgPlaying(true)}
          onError={() => setImgPlaying(false)}
          style={{ opacity: showImgVideo ? 1 : 0, transition: 'opacity 1s ease-out' }}
        />
      )}
      <video
        ref={(el) => {
          videoRef.current = el;
          // Apply mute/playsinline synchronously at element creation —
          // before the resource starts loading. iOS Safari decides autoplay
          // eligibility when the media begins loading; if muted/playsinline
          // are applied later (e.g. in an effect), iOS flags the video as
          // audio-bearing and blocks autoplay until it is reloaded.
          if (el) {
            el.muted = true;
            el.defaultMuted = true;
            el.playsInline = true;
            el.setAttribute('muted', '');
            el.setAttribute('playsinline', '');
          }
        }}
        className="hero-video pointer-events-none absolute inset-0 h-full w-full object-cover max-md:object-[50%_35%]"
        src={HERO_VIDEO}
        type="video/mp4"
        poster={HERO_POSTER}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        controls={false}
        onError={(e) => {
          const err = e.currentTarget?.error;
          console.error('[hero] video error:', err && err.code, err && err.message);
          setVideoFailed(true);
        }}
        // iOS can fire 'playing' before a frame is painted; reveal only once time advances
        onTimeUpdate={(e) => e.currentTarget.currentTime > 0 && !playing && setPlaying(true)}
        onPause={() => setPlaying(false)}
        style={{
          opacity: showVideo ? 1 : 0,
          transition: 'opacity 1s ease-out',
        }}
      />

      {/* darken behind the copy so small text stays readable over bright city lights */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent md:bg-gradient-to-tr md:from-black/70 md:via-black/20 md:to-transparent"
        aria-hidden
      />
      {/* hides the soft cloud band at the top of the footage behind the navbar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/80 to-transparent"
        aria-hidden
      />

      {/* drifting blueprint grid */}
      <div
        ref={gridRef}
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      />

      {/* content column */}
      <div className="relative z-20 flex h-full flex-col px-6 pt-6 md:px-12 lg:px-16">
        {/* navbar */}
        <div ref={menuRef} className="relative">
          <header
            className={`liquid-glass flex items-center justify-between rounded-xl px-4 py-2 transition-all duration-500 ${
              scrolled ? 'shadow-2xl shadow-black/40' : ''
            }`}
          >
            <a
              href="#top"
              className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight text-white"
              data-cursor="hover"
              aria-label="Alka Enterprises, back to top"
            >
              <LogoMark className="h-8 w-auto" />
              ALKA
              <span className="mono ml-2 hidden text-[10px] font-normal tracking-[0.25em] text-[#FF5A1F] sm:inline">
                EST. 1992
              </span>
            </a>
            <nav className="hidden gap-8 md:flex">
              {NAV.map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  data-cursor="hover"
                  className="text-sm text-white/90 transition-colors hover:text-gray-300"
                >
                  {l}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="#contact"
                data-cursor="hover"
                className="hidden rounded-lg bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100 sm:block"
              >
                Get a Quote
              </a>
              <button
                onClick={() => setOpen((o) => !o)}
                aria-label="Toggle menu"
                aria-expanded={open}
                className="rounded-lg p-2 text-white md:hidden"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </header>

          {open && (
            <div className="mobile-menu absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-xl md:hidden">
              <nav className="flex flex-col p-2">
                {NAV.map(([l, h]) => (
                  <a
                    key={l}
                    href={h}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-3 text-base text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {l}
                  </a>
                ))}
                <a
                  href={`tel:+${CONTACT.phonesRaw[0]}`}
                  onClick={() => setOpen(false)}
                  className="mono mt-1 flex items-center gap-2 rounded-lg px-4 py-3 text-sm text-[#FF5A1F]"
                >
                  <Phone size={14} /> {CONTACT.phones[0]}
                </a>
              </nav>
            </div>
          )}
        </div>

        {/* hero content */}
        <div className="flex flex-1 flex-col justify-end pb-14 md:pb-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-16">
          <div className="lg:col-span-7 xl:col-span-8">
            <FadeIn delay={100} duration={700}>
              <div className="mono mb-4 inline-flex items-center gap-2 text-[11px] tracking-[0.3em] text-white/80 uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.9)] sm:mb-5">
                <span className="breathe inline-block h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
                Since 1992, Grant Road, Mumbai
              </div>
            </FadeIn>
            <AnimatedHeading
              text={`Civil and structural work\nin Mumbai for ${new Date().getFullYear() - 1992} years.`}
              className="mb-3 text-[22px] leading-[1.15] font-normal text-white sm:text-3xl sm:leading-[1.2] md:leading-none md:text-5xl lg:text-5xl xl:text-6xl"
              style={{ letterSpacing: '-0.04em' }}
            />
            <FadeIn delay={300} duration={700}>
              <p className="mb-4 max-w-xl text-[15px] leading-relaxed text-gray-200 [text-shadow:0_1px_8px_rgba(0,0,0,0.9)] md:text-lg">
                We design, build and restore buildings in Mumbai, Thane, Pune,
                Bengaluru and Chennai.
              </p>
            </FadeIn>
            <FadeIn delay={450} duration={700}>
              <div className="flex flex-wrap gap-2.5 md:gap-4">
                <div className="relative">
                  <span className="breathe absolute -inset-3 -z-10 rounded-2xl bg-[#FF5A1F] opacity-40 blur-2xl" />
                  <Magnetic
                    href="#contact"
                    className="inline-block rounded-lg bg-[#CC4410] px-5 py-2.5 font-medium text-white md:px-8 md:py-3"
                  >
                    Discuss a Project
                  </Magnetic>
                </div>
                <Magnetic
                  href="#gallery"
                  className="liquid-glass inline-block rounded-lg border border-white/20 px-5 py-2.5 font-medium text-white transition-colors hover:bg-white hover:text-black md:px-8 md:py-3"
                >
                  View Our Work
                </Magnetic>
                <Magnetic
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 font-medium text-white md:px-6 md:py-3"
                >
                  WhatsApp
                </Magnetic>
              </div>
            </FadeIn>
          </div>

          <div className="mt-6 flex items-end justify-start md:mt-10 lg:col-span-5 lg:mt-0 lg:justify-end xl:col-span-4">
            <FadeIn delay={550} duration={700}>
              <div className="liquid-glass rounded-xl border border-white/20 px-6 py-3">
                <p className="whitespace-nowrap text-lg font-light text-white md:text-xl lg:text-2xl">
                  Civil · Structural · Restoration
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
