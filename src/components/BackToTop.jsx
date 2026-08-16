import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="Back to top"
      data-cursor="hover"
      className="liquid-glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 shadow-lg shadow-black/40 transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <ArrowUp size={18} className="text-[#FF5A1F]" />
    </button>
  );
}