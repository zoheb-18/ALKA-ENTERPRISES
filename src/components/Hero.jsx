import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { IMG, waLink, CONTACT, NAV } from '../data';
import { AnimatedHeading, FadeIn, LogoMark, Magnetic, useReducedMotion } from './ui';

// Tall screens (phones) get a portrait cut of the footage, so it is not a stretched slice of the wide one.
const PORTRAIT = typeof window !== 'undefined' && window.matchMedia('(max-aspect-ratio: 1/1)').matches;
const HERO_VIDEO = PORTRAIT ? IMG.heroVideoMobile : IMG.heroVideo;
const HERO_POSTER = PORTRAIT ? IMG.heroPosterMobile : IMG.heroPoster;

/* Intro: a building elevation drawn in orange lines over a dark backdrop, then the whole layer
   fades to reveal the hero photo and video. The headline and buttons do not wait for it. */
function Blueprint({ animating }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        opacity: animating ? 1 : 0,
        transition: animating ? 'none' : 'opacity 1s ease-out',
      }}
    >
      <div className="absolute inset-0 bg-site" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
        style={{
          transform: animating ? 'scale(1.08)' : 'scale(1)',
          transition: 'transform 3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          <style>{`
            @keyframes revealSilhouette {
              0% { clip-path: inset(50% 50% 50% 50%); opacity: 0; }
              30% { opacity: 0.4; }
              100% { clip-path: inset(0% 0% 0% 0%); opacity: 1; }
            }
            @keyframes revealStructure {
              0% { opacity: 0; transform: translateY(20px); }
              100% { opacity: 1; transform: translateY(0); }
            }
            @keyframes revealFacade {
              0% { opacity: 0; }
              50% { opacity: 0; }
              100% { opacity: 0.85; }
            }
            @keyframes revealDetails {
              0% { opacity: 0; transform: scale(0.95); }
              100% { opacity: 0.7; transform: scale(1); }
            }
            @keyframes revealGrid {
              0% { stroke-dashoffset: 2000; opacity: 0; }
              50% { opacity: 0.3; }
              100% { stroke-dashoffset: 0; opacity: 0.5; }
            }
            
            .layer-silhouette {
              animation: revealSilhouette 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
            .layer-structure {
              animation: revealStructure 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
              animation-delay: 0.5s;
              opacity: 0;
            }
            .layer-facade {
              animation: revealFacade 1.2s ease-out forwards;
              animation-delay: 0.9s;
              opacity: 0;
            }
            .layer-details {
              animation: revealDetails 0.7s ease-out forwards;
              animation-delay: 1.5s;
              opacity: 0;
            }
            .layer-grid {
              animation: revealGrid 1.5s ease-in-out forwards;
              stroke-dasharray: 2000;
              stroke-dashoffset: 2000;
            }
          `}</style>
          
          {/* Gradient for depth */}
          <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0.5" />
          </linearGradient>
          
          <linearGradient id="detailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#FF5A1F" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Layer 1: Background Grid - Subtle Construction Reference */}
        <g className="layer-grid" stroke="#FF5A1F" strokeWidth="0.5" fill="none" opacity="0.3">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`hgrid${i}`} x1="100" y1={150 + i * 60} x2="1340" y2={150 + i * 60} />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`vgrid${i}`} x1={180 + i * 70} y1="100" x2={180 + i * 70} y2="850" />
          ))}
        </g>

        {/* Layer 2: Primary Building Silhouette */}
        <g className="layer-silhouette">
          {/* Main tower mass */}
          <rect x="520" y="180" width="400" height="620" 
            stroke="url(#buildingGradient)" strokeWidth="2.5" fill="none" />
          {/* Roof structure */}
          <rect x="560" y="120" width="320" height="60" 
            stroke="url(#buildingGradient)" strokeWidth="2" fill="none" />
          {/* Side wings silhouettes */}
          <rect x="300" y="380" width="220" height="420" 
            stroke="url(#buildingGradient)" strokeWidth="2" fill="none" />
          <rect x="920" y="330" width="230" height="470" 
            stroke="url(#buildingGradient)" strokeWidth="2" fill="none" />
        </g>

        {/* Layer 3: Structural Grid - Floor Plates */}
        <g className="layer-structure" stroke="#FF5A1F" strokeWidth="1.2" fill="none">
          {/* Main tower floors */}
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`floor${i}`} x1="520" y1={230 + i * 52} x2="920" y2={230 + i * 52} />
          ))}
          {/* Left wing floors */}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`lfloor${i}`} x1="300" y1={430 + i * 52} x2="520" y2={430 + i * 52} />
          ))}
          {/* Right wing floors */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`rfloor${i}`} x1="920" y1={382 + i * 52} x2="1150" y2={382 + i * 52} />
          ))}
        </g>

        {/* Layer 4: Façade Details - Vertical Elements */}
        <g className="layer-facade" stroke="#FF5A1F" strokeWidth="1" fill="none">
          {/* Main tower columns */}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`col${i}`} x1={586 + i * 67} y1="180" x2={586 + i * 67} y2="800" />
          ))}
          {/* Window mullions - left wing */}
          {Array.from({ length: 3 }).map((_, i) => (
            <line key={`lmul${i}`} x1={350 + i * 70} y1="380" x2={350 + i * 70} y2="800" 
              strokeOpacity="0.6" />
          ))}
          {/* Window mullions - right wing */}
          {Array.from({ length: 3 }).map((_, i) => (
            <line key={`rmul${i}`} x1={980 + i * 70} y1="330" x2={980 + i * 70} y2="800" 
              strokeOpacity="0.6" />
          ))}
        </g>

        {/* Layer 5: Technical Details & Annotations */}
        <g className="layer-details" stroke="#FF5A1F" fill="none">
          {/* Ground line */}
          <line x1="120" y1="800" x2="1340" y2="800" strokeWidth="2.5" />
          {/* Dimension reference line */}
          <line x1="180" y1="840" x2="1280" y2="840" strokeWidth="1" strokeDasharray="8 6" opacity="0.6" />
          {/* Dimension markers */}
          <line x1="180" y1="826" x2="180" y2="854" strokeWidth="1.5" />
          <line x1="1280" y1="826" x2="1280" y2="854" strokeWidth="1.5" />
          
          {/* Section markers */}
          {Array.from({ length: 5 }).map((_, i) => (
            <g key={`section${i}`}>
              <line x1={450 + i * 140} y1="850" x2={450 + i * 140} y2="875" strokeWidth="1" />
              <circle cx={450 + i * 140} cy="862" r="3" fill="#FF5A1F" opacity="0.8" />
            </g>
          ))}
          
          {/* Roof detail circle */}
          <circle cx="720" cy="90" r="20" strokeWidth="1.5" opacity="0.7" />
          <line x1="720" y1="70" x2="720" y2="110" strokeWidth="1" opacity="0.7" />
          <line x1="700" y1="90" x2="740" y2="90" strokeWidth="1" opacity="0.7" />
          
          {/* Elevation markers */}
          <text x="450" y="825" fontSize="11" fill="#FF5A1F" fontFamily="monospace" opacity="0.8">A</text>
          <text x="1020" y="825" fontSize="11" fill="#FF5A1F" fontFamily="monospace" opacity="0.8">B</text>
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  const rm = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const gridRef = useRef(null);
  const [intro, setIntro] = useState(true);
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

  // the line drawing finishes at 2.2 s; then the layer fades out (skipped with "Reduce motion")
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), rm ? 0 : 2400);
    return () => clearTimeout(t);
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
        // autoplay blocked (iOS Low Power Mode): a slow drift gives the still photo some motion
        className={`absolute inset-0 h-full w-full object-cover ${imgFallback || videoFailed ? 'hero-drift' : ''}`}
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
      {!rm && <Blueprint animating={intro} />}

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
