import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './ui';

export default function Cursor() {
  const rm = useReducedMotion();
  const dot = useRef(null);
  const [mode, setMode] = useState('default');
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (rm) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setOn(true);
    let x = window.innerWidth / 2,
      y = window.innerHeight / 2,
      cx = x,
      cy = y,
      raf = 0;

    // the loop runs only while the dot is catching up with the mouse, then stops
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (dot.current)
        dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target?.closest?.('[data-cursor]');
      const v = t?.dataset.cursor;
      setMode(v === 'view' ? 'view' : v === 'hover' ? 'hover' : 'default');
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, [rm]);

  if (!on) return null;

  const size = mode === 'view' ? 92 : mode === 'hover' ? 44 : 14;

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[200] hidden items-center justify-center rounded-full mix-blend-difference lg:flex"
      style={{
        width: size,
        height: size,
        background: mode === 'default' ? '#FF5A1F' : 'rgba(241,238,231,0.95)',
        transition: 'width .35s cubic-bezier(.22,1,.36,1), height .35s cubic-bezier(.22,1,.36,1), background .3s',
      }}
    >
      {mode === 'view' && (
        <span className="mono text-[9px] tracking-[0.2em] text-black uppercase">
          View
          <br />
          Project
        </span>
      )}
    </div>
  );
}
