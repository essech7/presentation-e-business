import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Maximize, Menu, Minimize, Zap, ZapOff } from 'lucide-react';
import { usePresentation } from '../PresentationContext';
import { SECTIONS, firstScreenOfSection } from '../data/structure';

export default function Navigation({
  sourcesOpen,
  setSourcesOpen,
  menuOpen,
  setMenuOpen,
  reducedMotion,
  setReducedMotion,
}) {
  const { index, total: TOTAL_SCREENS, goTo, next, prev, section } = usePresentation();
  const current = SECTIONS.find((s) => s.id === section);
  const [fullscreen, setFullscreen] = useState(false);

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } catch {
      /* fullscreen not available */
    }
  };

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        setSourcesOpen(false);
        setMenuOpen(false);
        window.dispatchEvent(new CustomEvent('presentation:escape'));
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (!sourcesOpen) next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!sourcesOpen) prev();
      }
    };
    const onKeyUp = (e) => {
      // stop Space from also "clicking" a focused button after it advanced the slide
      if (e.key === ' ' && e.target?.tagName === 'BUTTON') e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [next, prev, sourcesOpen, setSourcesOpen, setMenuOpen]);

  const progress = ((index + 1) / TOTAL_SCREENS) * 100;
  const btn =
    'flex items-center gap-2 px-4 py-2.5 rounded-xl border border-cyan-500/30 bg-panel/90 hover:bg-glow/15 hover:border-glow font-bold text-base transition-colors disabled:opacity-30 disabled:hover:bg-panel/90';

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Contents"
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 w-[min(92vw,34rem)] rounded-2xl bg-panel border border-glow/40 shadow-glow p-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => goTo(firstScreenOfSection(s.id))}
                className={`w-full flex items-center gap-4 text-left px-4 py-2.5 rounded-lg text-lg font-semibold hover:bg-white/10 ${
                  s.id === section ? 'text-glow bg-glow/10' : ''
                }`}
              >
                <span className="w-7 h-7 shrink-0 rounded-full border border-current grid place-items-center text-sm">{s.id}</span>
                {s.name}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <footer className="absolute bottom-0 inset-x-0 z-20 bg-navy/90 backdrop-blur-md border-t border-cyan-500/20">
        <div className="h-1.5 bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-electric via-glow to-soft"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <div className="flex items-center justify-between gap-3 px-6 py-3">
          <div className="flex items-center gap-2">
            <button className={btn} onClick={prev} disabled={index === 0} aria-label="Previous screen">
              <ChevronLeft size={20} /> Prev
            </button>
            <button className={btn} onClick={next} disabled={index === TOTAL_SCREENS - 1} aria-label="Next screen">
              Next <ChevronRight size={20} />
            </button>
          </div>

          <div className="hidden md:flex flex-col items-center leading-tight">
            <span className="text-xs uppercase tracking-[0.25em] text-mute">
              Section {section} / 9 · Screen {index + 1} / {TOTAL_SCREENS}
            </span>
            <span className="text-lg font-black text-glow">{current?.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button className={btn} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Contents menu">
              <Menu size={20} /> <span className="hidden lg:inline">Contents</span>
            </button>
            <button className={btn} onClick={() => setSourcesOpen(true)} aria-label="Sources">
              <BookOpen size={20} /> <span className="hidden lg:inline">Sources</span>
            </button>
            <button
              className={btn}
              onClick={() => setReducedMotion(!reducedMotion)}
              aria-pressed={reducedMotion}
              aria-label="Toggle reduced motion"
              title="Reduced motion"
            >
              {reducedMotion ? <ZapOff size={20} /> : <Zap size={20} />}
            </button>
            <button className={btn} onClick={toggleFullscreen} aria-label="Toggle full screen">
              {fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
