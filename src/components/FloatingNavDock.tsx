import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { Lang } from '../i18n/config';

interface FloatingNavDockProps {
  lang: Lang;
}

export function FloatingNavDock({ lang }: FloatingNavDockProps) {
  const [showDock, setShowDock] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShowDock(scrollTop > 220);
      setProgress(docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Subtle 2px Gold Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-200 transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Gentle Floating Dock when Scrolled Down */}
      <div
        aria-label={lang === 'kn' ? 'ತ್ವರಿತ ನ್ಯಾವಿಗೇಷನ್' : 'Quick scroll navigation'}
        className={`no-print fixed right-4 bottom-20 lg:bottom-7 lg:right-7 z-30 flex items-center gap-1.5 p-1.5 rounded-2xl bg-navy-900/95 backdrop-blur-md border border-gold-500/35 shadow-2xl shadow-black/70 transition-all duration-500 ease-out ${
          showDock
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={scrollToTop}
          title={lang === 'kn' ? 'ಮೇಲೆ ಹೋಗಿ' : 'Back to Top'}
          aria-label={lang === 'kn' ? 'ಮೇಲೆ ಹೋಗಿ' : 'Back to Top'}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>{lang === 'kn' ? 'ಮೇಲೆ' : 'Top'}</span>
        </button>
      </div>
    </>
  );
}