import { motion } from 'framer-motion';
import { ShoppingCart, Globe2, Check } from 'lucide-react';
import { ScreenFrame, ScreenHeader } from '../ui';
import EcosystemInspector from '../interactive/EcosystemInspector';
import presentationVideo from './assets/presentation-video.mp4'; // Path updated to point to src/components/sections/assets/

const COMMERCE = ['Online product catalog', 'Shopping cart & checkout', 'Payment transactions', 'Order confirmation'];
const BUSINESS = [
  'Everything in e-commerce, plus…',
  'Supply chain & inventory integration',
  'Customer care & CRM',
  'Internal operations: finance, HR, collaboration',
  'Data analytics & digital strategy',
];

export function DefinitionScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="03 · Introduction"
        title="E-Commerce vs. E-Business"
        subtitle="Buying and selling online is only one slice of going digital."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border-2 border-electric bg-panel/80 p-6"
        >
          <div className="flex items-center gap-3">
            <ShoppingCart className="text-electric" size={36} />
            <h2 className="text-2xl md:text-3xl font-extrabold">E-Commerce</h2>
          </div>
          <p className="mt-2 text-lg font-semibold text-electric">The transaction</p>
          <p className="mt-2 text-lg text-mute">
            Buying and selling goods or services over the internet.
          </p>
          <ul className="mt-4 space-y-2">
            {COMMERCE.map((t) => (
              <li key={t} className="flex items-start gap-2 text-lg">
                <Check className="mt-1 flex-none text-electric" size={20} /> {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border-2 border-glow bg-panel/80 p-6 shadow-glow"
        >
          <div className="flex items-center gap-3">
            <Globe2 className="text-glow" size={36} />
            <h2 className="text-2xl md:text-3xl font-extrabold">E-Business</h2>
          </div>
          <p className="mt-2 text-lg font-semibold text-glow">The transformation</p>
          <p className="mt-2 text-lg text-mute">
            Using digital technology across the whole organization and its partners.
          </p>
          <ul className="mt-4 space-y-2">
            {BUSINESS.map((t) => (
              <li key={t} className="flex items-start gap-2 text-lg">
                <Check className="mt-1 flex-none text-glow" size={20} /> {t}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Video Showcase Container */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 p-4 rounded-2xl bg-panel/60 border border-glow/30 backdrop-blur-md relative overflow-hidden group shadow-lg"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs font-bold tracking-wider uppercase text-glow">Featured Project Video Showcase</span>
          </div>
          <span className="text-[10px] text-mute px-2 py-0.5 rounded bg-navy border border-slate-700">HD MP4 Playback</span>
        </div>

        <div className="relative w-full aspect-[21/9] rounded-xl bg-navy border border-slate-800 overflow-hidden group-hover:border-glow/50 transition-colors shadow-inner flex items-center justify-center">
          <video
            src={presentationVideo}
            controls
            playsInline
            preload="auto"
            className="w-full h-full object-contain rounded-xl"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 flex items-center justify-center gap-4"
      >
        <div className="relative flex h-20 w-full max-w-xl items-center justify-center rounded-full border-2 border-glow/60 bg-glow/10">
          <div className="flex h-14 w-52 items-center justify-center rounded-full border-2 border-electric bg-electric/20 text-base font-bold">
            E-Commerce
          </div>
          <span className="absolute right-6 text-base font-bold text-glow">E-Business</span>
        </div>
      </motion.div>
      <p className="mt-1 text-center text-base text-mute">E-commerce is a subset of e-business.</p>
    </ScreenFrame>
  );
}

export function EcosystemScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="03 · Introduction"
        title="Inside a Digital Business"
        subtitle="Five connected systems share one stream of data. Click a node to inspect it."
      />
      <EcosystemInspector />
    </ScreenFrame>
  );
}