import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, X } from 'lucide-react';
import { SOURCES } from '../data/structure';

export default function SourcesModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-label="Academic references"
            className="fixed top-0 right-0 h-full w-full max-w-2xl z-50 bg-panel border-l border-glow/30 shadow-glow flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28 }}
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="flex items-center gap-3 text-2xl font-black">
                <BookOpen className="text-glow" /> Sources &amp; References
              </h2>
              <button onClick={onClose} aria-label="Close sources" className="p-2 rounded-lg hover:bg-white/10">
                <X />
              </button>
            </div>
            <ol className="flex-1 overflow-y-auto thin-scroll p-6 space-y-5 list-decimal list-inside marker:text-glow marker:font-bold">
              {SOURCES.map((s) => (
                <li key={s.cite} className="text-base leading-relaxed text-white">
                  <span>{s.cite}</span>
                  <span className="block mt-1 ml-6 text-sm text-soft">Used for: {s.note}</span>
                </li>
              ))}
            </ol>
            <p className="p-4 text-xs text-mute border-t border-white/10">
              Scenario figures in the simulators are illustrative teaching data, not empirical statistics.
            </p>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
