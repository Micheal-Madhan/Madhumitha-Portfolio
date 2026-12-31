import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="hidden sm:inline-flex fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#0F766E] hover:bg-[#115E59] text-white border border-[#2DD4BF]/50 shadow-lg items-center justify-center transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
    >
      <ArrowUp className="w-4 h-4 text-[#2DD4BF]" />
    </button>
  );
}
