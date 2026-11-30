import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { usePresentation } from '../../PresentationContext';
import { SECTIONS, firstScreenOfSection } from '../../data/structure';
import { ScreenFrame, ScreenHeader } from '../ui';

export default function Contents() {
  const { section, goTo } = usePresentation();
  const rows = [SECTIONS.slice(0, 3), SECTIONS.slice(3, 6), SECTIONS.slice(6, 9)];

  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="02 · Table of Contents"
        title="The Roadmap"
        subtitle="Nine stops on our journey. Click any node to jump straight to it."
      />
      <div className="mx-auto mt-4 max-w-5xl space-y-8">
        {rows.map((row, r) => (
          <div key={r} className="flex items-center justify-center">
            {row.map((s, i) => {
              const active = s.id === section;
              return (
                <Fragment key={s.id}>
                  {i > 0 && <div className="h-1 w-6 md:w-16 flex-none rounded bg-glow/40" />}
                  <motion.button
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => goTo(firstScreenOfSection(s.id))}
                    aria-current={active ? 'step' : undefined}
                    className={`flex w-40 md:w-56 flex-none flex-col items-center gap-2 rounded-2xl border px-3 py-5 text-center transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
                      active
                        ? 'border-glow bg-glow/20 shadow-glow'
                        : 'border-glow/25 bg-panel/80 hover:border-glow'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-xl font-black ${
                        active ? 'bg-glow text-navy' : 'bg-electric text-white'
                      }`}
                    >
                      {s.id}
                    </span>
                    <span className="text-base md:text-xl font-bold text-white">{s.name}</span>
                    {active && (
                      <span className="text-xs font-bold uppercase tracking-widest text-glow">
                        You are here
                      </span>
                    )}
                  </motion.button>
                </Fragment>
              );
            })}
          </div>
        ))}
      </div>
    </ScreenFrame>
  );
}
