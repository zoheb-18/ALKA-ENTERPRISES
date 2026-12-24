import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Pause, Play } from 'lucide-react';
import { srcSet } from './brand';

const HOLD_THEN = 1300;
const WIPE = 2000;
const HOLD_NOW = 2700;
const TOTAL = HOLD_THEN + WIPE + HOLD_NOW;
const RESUME = 5000; // idle time after a visitor lets go

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const unease = (p) => (p < 0.5 ? Math.sqrt(p / 2) : 1 - Math.sqrt((1 - p) / 2));
const clamp = (v) => Math.min(100, Math.max(0, v));
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC4410]';
const btn = `min-h-11 rounded-lg border border-[#0B0D0E]/20 text-sm font-medium text-[#0B0D0E] transition-colors hover:border-[#CC4410] hover:text-[#CC4410] ${ring}`;
const tag = 'pointer-events-none absolute top-3 rounded-md px-3 py-1.5 text-sm font-medium text-white md:top-5';

// The dividing line leans: its top sits 10% of the width to the right of its foot.
const TOP = 'var(--cut) * 1.1%';
const slice = (w) => `polygon(calc(${TOP}) 0, calc(${TOP} + ${w}) 0, calc(${TOP} - 10% + ${w}) 100%, calc(${TOP} - 10%) 100%)`;

/* One frame, several then/now pairs. It wipes from then to now by itself and moves on to the next pair;
   dragging, the arrow keys or the buttons take over, and it carries on when left alone. */
export default function BeforeAfter({ pairs }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !calm());
  const [first] = useState(() => (calm() ? 50 : 100));
  const [inView, setInView] = useState(false);
  const root = useRef(null);
  const frame = useRef(null);
  const range = useRef(null);
  const cut = useRef(first);
  const drag = useRef(null);
  const idleUntil = useRef(0);

  // 100 shows only "then", 0 only "now"
  const setCut = (v) => {
    cut.current = v;
    root.current.style.setProperty('--cut', v);
    range.current.value = v;
  };
  const takeOver = () => (idleUntil.current = performance.now() + RESUME);
  const show = (i, v) => {
    takeOver();
    root.current.style.setProperty('--done', 0);
    setActive(i);
    setCut(v);
  };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    let raf;
    let start = null;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (now < idleUntil.current) return void (start = null);
      // carry on from wherever the visitor left the line
      if (start === null) start = now - (cut.current < 100 ? HOLD_THEN + WIPE * unease(1 - cut.current / 100) : 0);
      const t = now - start;
      if (t >= TOTAL) {
        start = now;
        setCut(100);
        setActive((a) => (a + 1) % pairs.length);
      } else if (t > HOLD_THEN) {
        setCut(t < HOLD_THEN + WIPE ? 100 * (1 - ease((t - HOLD_THEN) / WIPE)) : 0);
      }
      root.current.style.setProperty('--done', Math.min(1, t / TOTAL) % 1);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView, pairs.length]);

  const follow = (e) => {
    const r = frame.current.getBoundingClientRect();
    // undo the lean, so the line passes under the pointer
    const x = (e.clientX - r.left) / r.width + ((e.clientY - r.top) / r.height) * 0.1;
    setCut(clamp((x / 1.1) * 100));
  };
  const letGo = (e) => {
    if (!drag.current) return;
    if (e.type === 'pointerup' && !drag.current.moved) follow(e); // a tap moves the line there
    drag.current = null;
    takeOver();
  };

  const pair = pairs[active];
  const layer = 'absolute inset-0 h-full w-full object-cover';
  // both photos settle back together while the new one is uncovered
  const zoom = { transform: 'scale(calc(1 + var(--cut) * 0.0007))' };

  return (
    <div ref={root} style={{ '--cut': first, '--done': 0 }} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_250px]">
      <div
        ref={frame}
        data-cursor="hover"
        onPointerDown={(e) => {
          if (e.button) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, moved: false };
          idleUntil.current = Infinity;
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          if (Math.abs(e.clientX - drag.current.x) > 5) drag.current.moved = true;
          if (drag.current.moved) follow(e);
        }}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        className="relative aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl bg-[#0B0D0E] select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#CC4410] md:aspect-[3/2]"
      >
        {pairs.map((x, i) => (
          <div key={x.then} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? '' : 'opacity-0'}`}>
            <img src={x.now} srcSet={srcSet(x.now)} sizes="(min-width: 1024px) 900px, 100vw" alt={`${x.name}, ${x.view.toLowerCase()}, finished`} loading="lazy" draggable="false" className={layer} style={zoom} />
            <div className="absolute inset-0" style={{ clipPath: `polygon(0 0, calc(${TOP}) 0, calc(${TOP} - 10%) 100%, 0 100%)` }}>
              <img src={x.then} srcSet={srcSet(x.then)} sizes="(min-width: 1024px) 900px, 100vw" alt={`${x.name}, ${x.view.toLowerCase()}, during the work`} loading="lazy" draggable="false" className={layer} style={zoom} />
            </div>
          </div>
        ))}
        <span className="pointer-events-none absolute inset-0 bg-[#FF5A1F]/25" style={{ clipPath: slice('3%'), opacity: 'calc(var(--cut) / 4)' }} />
        <span className="pointer-events-none absolute inset-0 bg-[#FF5A1F]" style={{ clipPath: slice('0.45%'), opacity: 'calc(var(--cut) / 4)' }} />
        <span className={`${tag} left-3 bg-black/70 md:left-5`} style={{ opacity: 'calc((var(--cut) - 14) / 10)' }}>Then</span>
        <span className={`${tag} right-3 bg-[#CC4410] md:right-5`} style={{ opacity: 'calc((86 - var(--cut)) / 10)' }}>Now</span>
        <span
          className="pointer-events-none absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#CC4410] text-white shadow-lg ring-4 ring-white/80"
          style={{ left: `calc(${TOP} - 5%)` }}
        >
          <MoveHorizontal size={22} aria-hidden="true" />
        </span>
        {/* keyboard and screen readers; pointers use the frame itself */}
        <input
          ref={range}
          type="range"
          min="0"
          max="100"
          step="0.1"
          defaultValue={first}
          aria-label={`${pair.name}, ${pair.view.toLowerCase()}: slide between then and now`}
          onKeyDown={(e) => {
            const d = { ArrowLeft: -10, ArrowRight: 10 }[e.key];
            if (!d) return;
            e.preventDefault();
            takeOver();
            setCut(clamp(cut.current + d));
          }}
          onInput={(e) => {
            takeOver();
            setCut(+e.target.value);
          }}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-4 gap-2 lg:grid-cols-2" role="group" aria-label="Choose a photo pair">
          {pairs.map((x, i) => (
            <button
              key={x.then}
              type="button"
              onClick={() => show(i, 100)}
              aria-pressed={i === active}
              aria-label={`${x.name}, ${x.view.toLowerCase()}`}
              className={`relative overflow-hidden rounded-lg transition-opacity ${ring} ${i === active ? 'ring-2 ring-[#CC4410]' : 'opacity-60 hover:opacity-100'}`}
            >
              <img src={x.now.replace('.webp', '-800.webp')} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              {i === active && <span className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#FF5A1F]" style={{ transform: 'scaleX(var(--done))' }} />}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => show(active, 100)} className={`${btn} flex-1`}>Then</button>
          <button type="button" onClick={() => show(active, 0)} className={`${btn} flex-1`}>Now</button>
          <button
            type="button"
            onClick={() => {
              idleUntil.current = 0;
              setPlaying(!playing);
            }}
            aria-label={playing ? 'Stop the automatic change' : 'Play the automatic change'}
            className={`${btn} grid w-11 place-items-center`}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        </div>
        <div className="min-h-24 lg:min-h-0">
          <p className="text-lg font-medium text-[#0B0D0E]">{pair.name}</p>
          <p className="text-sm text-[#5A5F68]">{pair.view}</p>
          {pair.credit && (
            <p className="mt-2 text-[13px] leading-relaxed text-[#5A5F68]">
              “Now” photo: <a href={pair.credit.url} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 hover:text-[#CC4410] ${ring}`}>{pair.credit.by}</a>,{' '}
              <a href={pair.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className={`underline underline-offset-2 hover:text-[#CC4410] ${ring}`}>{pair.credit.license}</a>{pair.credit.changes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
