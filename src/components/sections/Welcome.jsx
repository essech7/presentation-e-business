import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Store, CreditCard, Truck, ArrowRight, Wifi } from 'lucide-react';
import { usePresentation } from '../../PresentationContext';

const NODES = [
  { Icon: Smartphone, label: 'Mobile', x: 10, y: 22 },
  { Icon: Store, label: 'Online Store', x: 90, y: 22 },
  { Icon: CreditCard, label: 'Payments', x: 10, y: 82 },
  { Icon: Truck, label: 'Global Logistics', x: 90, y: 82 },
];

export default function Welcome() {
  const { goTo } = usePresentation();
  const [scanning, setScanning] = useState(false);

  return (
    <section className="relative flex h-full w-full items-center justify-center px-6 md:px-12">
      <div className="relative h-[min(560px,100%)] w-full max-w-6xl overflow-hidden rounded-3xl border border-glow/30 bg-panel/70 backdrop-blur-md shadow-glow">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {NODES.map((n, i) => (
            <line
              key={i}
              x1={n.x}
              y1={n.y}
              x2="50"
              y2="52"
              stroke="#43E6E0"
              strokeWidth="0.35"
              className="flow"
              vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: 2 }}
            />
          ))}
        </svg>

        {NODES.map(({ Icon, label, x, y }, i) => (
          <motion.div
            key={label}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.15 }}
          >
            <div className="rounded-2xl border border-glow/50 bg-navy p-4 shadow-glow">
              <Icon size={36} className="text-glow" />
            </div>
            <span className="text-sm md:text-base font-semibold text-mute">{label}</span>
          </motion.div>
        ))}

        <div className="absolute left-1/2 top-[52%] w-[72%] max-w-2xl -translate-x-1/2 -translate-y-1/2 text-center rounded-3xl bg-navy/90 px-6 py-5 backdrop-blur-sm">
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.35em] text-glow">
            E-Business Course
          </p>
          <h1 className="mt-2 text-4xl md:text-6xl font-black leading-[1.1] tracking-wide text-white">
            E-Business: <span className="text-glow">Beyond the Click</span>
          </h1>
          <p className="mt-3 text-base md:text-xl text-mute">
            How digital technology is transforming the way we do business.
          </p>
          <p className="mt-5 text-lg md:text-2xl font-semibold text-soft">
            “What would happen if the internet disappeared for 24 hours?”
          </p>
          <button
            onClick={() => setScanning(true)}
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-electric px-7 py-3 text-lg md:text-xl font-bold text-white shadow-glow transition hover:bg-glow hover:text-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60"
          >
            Begin the Journey <ArrowRight />
          </button>
        </div>

        <AnimatePresence>
          {scanning && (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center bg-navy/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="absolute left-0 right-0 h-1 bg-glow shadow-glow"
                initial={{ top: '0%' }}
                animate={{ top: '100%' }}
                transition={{ duration: 1.4, ease: 'linear' }}
                onAnimationComplete={() => goTo(1)}
              />
              <div className="text-center">
                <Wifi className="mx-auto text-glow" size={56} />
                <p className="mt-4 text-2xl font-bold tracking-widest text-white">SCANNING NETWORK…</p>
                <p className="mt-1 text-lg text-mute">4 nodes online · connection established</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
