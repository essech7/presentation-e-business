import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { PresentationContext } from '../PresentationContext';
import { SCREENS as SCREEN_META } from '../data/structure';
import Welcome from './sections/Welcome';
import Contents from './sections/Contents';
import { DefinitionScreen, EcosystemScreen } from './sections/Introduction';
import Features from './sections/Features';
import { BenefitsScreen, SimulatorScreen } from './sections/Advantages';
import { RisksScreen, RedFlagsScreen } from './sections/Risks';
import { AIIntroScreen, AISimScreen, ResponsibleAIScreen } from './sections/AIImpact';
import Conclusion from './sections/Conclusion';
import Perspective from './sections/Perspective';
import ThankYou from './sections/ThankYou';

// Order must match SCREENS in data/structure.js (15 screens including Thank You).
const SCREEN_COMPONENTS = [
  Welcome,
  Contents,
  DefinitionScreen,
  EcosystemScreen,
  Features,
  BenefitsScreen,
  SimulatorScreen,
  RisksScreen,
  RedFlagsScreen,
  AIIntroScreen,
  AISimScreen,
  ResponsibleAIScreen,
  Conclusion,
  Perspective,
  ThankYou,
];
const TOTAL_SCREENS = SCREEN_COMPONENTS.length;
import Navigation from './Navigation.jsx';
import SourcesModal from './SourcesModal.jsx';
import DataStream from './DataStream.jsx';

export default function PresentationShell() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const go = useCallback(
    (target) => {
      const t = Math.max(0, Math.min(TOTAL_SCREENS - 1, target));
      setDirection(t >= index ? 1 : -1);
      setIndex(t);
      setMenuOpen(false);
    },
    [index]
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  const ctx = useMemo(
    () => ({
      index,
      total: TOTAL_SCREENS,
      goTo: go,
      next,
      prev,
      reduced: reducedMotion,
      section: SCREEN_META[index].section, // 1-based section id
    }),
    [index, go, next, prev, reducedMotion]
  );

  const Screen = SCREEN_COMPONENTS[index];

  return (
    <PresentationContext.Provider value={ctx}>
      <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
        <div className={`relative h-full w-full bg-navy overflow-hidden ${reducedMotion ? 'reduce-motion' : ''}`}>
          <div className="absolute inset-0 bg-grid" aria-hidden="true" />
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(60% 50% at 80% 10%, rgba(47,128,237,0.18), transparent), radial-gradient(50% 45% at 10% 90%, rgba(155,140,255,0.14), transparent)',
            }}
          />
          <DataStream />

          <main className="relative h-full w-full" aria-live="polite">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                className="absolute inset-0"
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.28 }}
              >
                <Screen />
              </motion.div>
            </AnimatePresence>
          </main>

          <Navigation
            sourcesOpen={sourcesOpen}
            setSourcesOpen={setSourcesOpen}
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            reducedMotion={reducedMotion}
            setReducedMotion={setReducedMotion}
          />
          <SourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />

          {/* Persistent Author Watermark */}
          <div className="fixed bottom-3 right-4 z-50 pointer-events-none opacity-60 hover:opacity-100 transition-opacity duration-300">
            <span className="text-xs font-medium tracking-wider text-slate-300 bg-navy/90 px-3 py-1 rounded-full border border-cyan/25 shadow-xl backdrop-blur-md">
              Created by <strong className="text-cyan font-semibold">Esse Chaouch</strong>
            </span>
          </div>
        </div>
      </MotionConfig>
    </PresentationContext.Provider>
  );
}