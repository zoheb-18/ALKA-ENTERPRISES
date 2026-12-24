import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Pause, Play } from 'lucide-react';
import { srcSet } from './brand';

const HOLD_BEFORE = 1500;
const WIPE = 1800;
const HOLD_AFTER = 2600;
const RESUME = 5000; // idle time after a visitor lets go

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const unease = (p) => (p < 0.5 ? Math.sqrt(p / 2) : 1 - Math.sqrt((1 - p) / 2));
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const btn = 'rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember';
const tag = 'pointer-events-none absolute top-3 rounded bg-black/70 px-2.5 py-1 text-[13px] text-white';

/* One frame, several before/after pairs. It wipes from before to after by itself and moves on to the
   next pair; dragging, the arrow keys or the buttons take over, and it carries on when left alone. */
export default function BeforeAfter({ pairs, name }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !calm());
  const [first] = useState(() => (calm() ? 50 : 100));
  const [inView, setInView] = useState(false);
  const frame = useRef(null);
  const range = useRef(null);
  const idleUntil = useRef(0);

  // --cut is how far the line is from the left: 100 shows only "before", 0 only "after"
  const setCut = (v) => {
    frame.current.style.setProperty('--cut', v);
    range.current.value = v;
  };
  const takeOver = () => (idleUntil.current = performance.now() + RESUME);
  const show = (i, cut) => {
    takeOver();
    setActive(i);
    setCut(cut);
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
      if (start === null) start = now - (range.current.value < 100 ? HOLD_BEFORE + WIPE * unease(1 - range.current.value / 100) : 0);
      const t = now - start;
      if (t < HOLD_BEFORE) return;
      if (t < HOLD_BEFORE + WIPE) return setCut(100 * (1 - ease((t - HOLD_BEFORE) / WIPE)));
      if (t < HOLD_BEFORE + WIPE + HOLD_AFTER) return setCut(0);
      setCut(100);
      start = now;
      setActive((a) => (a + 1) % pairs.length);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView, pairs.length]);

  const pair = pairs[active];
  const layer = 'absolute inset-0 h-full w-full object-cover';

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_200px]">
      <div
        ref={frame}
        style={{ '--cut': first }}
        className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-site-2 select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ember"
      >
        {pairs.map((x, i) => (
          <div key={x.label} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-500 ${i === active ? '' : 'opacity-0'}`}>
            <img src={x.after} srcSet={srcSet(x.after)} sizes="(min-width: 1024px) 860px, 100vw" alt={`${name}, ${x.label.toLowerCase()} after`} loading="lazy" draggable="false" className={layer} />
            <img
              src={x.before}
              srcSet={srcSet(x.before)}
              sizes="(min-width: 1024px) 860px, 100vw"
              alt={`${name}, ${x.label.toLowerCase()} before`}
              loading="lazy"
              draggable="false"
              className={layer}
              style={{ clipPath: 'inset(0 calc(100% - var(--cut) * 1%) 0 0)' }}
            />
          </div>
        ))}
        <span className={`${tag} left-3`} style={{ opacity: 'calc((var(--cut) - 12) / 10)' }}>Before</span>
        <span className={`${tag} right-3`} style={{ opacity: 'calc((88 - var(--cut)) / 10)' }}>After</span>
        <span className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: 'calc(var(--cut) * 1%)' }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-site shadow-lg">
            <MoveHorizontal size={20} aria-hidden="true" />
          </span>
        </span>
        <input
          ref={range}
          type="range"
          min="0"
          max="100"
          step="0.1"
          defaultValue={first}
          aria-label={`${pair.label}: slide between before and after`}
          onPointerDown={() => (idleUntil.current = Infinity)}
          onPointerUp={takeOver}
          onPointerCancel={takeOver}
          onKeyDown={(e) => {
            const d = { ArrowLeft: -10, ArrowRight: 10 }[e.key];
            if (!d) return;
            e.preventDefault();
            takeOver();
            setCut(Math.min(100, Math.max(0, +range.current.value + d)));
          }}
          onInput={(e) => setCut(+e.target.value)}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-2 lg:grid-cols-1" role="group" aria-label="Choose a view">
          {pairs.map((x, i) => (
            <button
              key={x.label}
              type="button"
              onClick={() => show(i, 100)}
              aria-pressed={i === active}
              className={`${btn} overflow-hidden text-left text-sm ${i === active ? 'border-ember text-concrete' : 'border-white/15 text-soft hover:border-ember'}`}
            >
              <img src={srcSet(x.after).split(' ')[0]} alt="" loading="lazy" className="aspect-[2/1] w-full object-cover" />
              <span className="block px-3 py-2">{x.label}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => show(active, 100)} className={`${btn} min-h-11 flex-1 border-white/15 px-3 text-sm text-soft hover:border-ember`}>Before</button>
          <button type="button" onClick={() => show(active, 0)} className={`${btn} min-h-11 flex-1 border-white/15 px-3 text-sm text-soft hover:border-ember`}>After</button>
          <button
            type="button"
            onClick={() => {
              idleUntil.current = 0;
              setPlaying(!playing);
            }}
            aria-label={playing ? 'Stop the automatic change' : 'Play the automatic change'}
            className={`${btn} grid min-h-11 w-11 place-items-center border-white/15 text-soft hover:border-ember`}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        </div>
        {pair.credit && (
          <p className="text-[13px] leading-relaxed text-muted">
            After photo: <a href={pair.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ember">{pair.credit.by}</a>,{' '}
            <a href={pair.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ember">{pair.credit.license}</a>{pair.credit.changes}
          </p>
        )}
      </div>
    </div>
  );
}
