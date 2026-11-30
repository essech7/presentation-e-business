import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Waypoints, ShieldCheck, Globe2, MessageCircleQuestion } from 'lucide-react';
import { ScreenFrame, ScreenHeader } from '../ui';

const TRENDS = [
  { id: 'agentic', label: 'Agentic AI', Icon: Bot, text: 'AI agents that plan and complete multi-step tasks for customers and staff, such as comparing offers and placing orders.' },
  { id: 'hyper', label: 'Hyper-Personalization', Icon: Sparkles, text: 'Real-time, individual-level experiences using context, behaviour and preferences, balanced with privacy.' },
  { id: 'connected', label: 'Connected Commerce', Icon: Waypoints, text: 'Seamless journeys across apps, social media, stores, voice and smart devices.' },
  { id: 'trust', label: 'Digital Trust', Icon: ShieldCheck, text: 'Security, transparency and ethical data use become the main competitive differentiator.' },
];

const OPTIONS = ['AI', 'Mobile & social commerce', 'Data analytics', 'Automation', 'Secure payments'];

export default function Perspective() {
  const [trend, setTrend] = useState('agentic');
  const [pick, setPick] = useState(null);
  const t = TRENDS.find((x) => x.id === trend);

  return (
    <ScreenFrame>
      <ScreenHeader kicker="09 · Perspective" title="What Comes Next" subtitle="Four trends shaping the next decade of e-business." />

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="grid grid-cols-2 gap-3">
            {TRENDS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setTrend(id)}
                aria-pressed={trend === id}
                className={`flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
                  trend === id ? 'border-glow bg-glow/15 shadow-glow' : 'border-glow/20 bg-panel/80 hover:border-glow/60'
                }`}
              >
                <Icon size={30} className="text-glow" />
                <span className="text-lg font-bold">{label}</span>
              </button>
            ))}
          </div>
          <motion.p key={trend} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 rounded-xl bg-panel/80 p-4 text-xl">
            {t.text}
          </motion.p>
        </div>

        <div className="rounded-2xl border-2 border-soft/50 bg-panel/80 p-5 shadow-violet">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-soft">
            <MessageCircleQuestion size={20} /> Discussion
          </p>
          <h2 className="mt-2 text-xl md:text-2xl font-extrabold">
            If you launched a business tomorrow, which digital technology would give you the greatest competitive advantage, and why?
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {OPTIONS.map((o) => (
              <button
                key={o}
                onClick={() => setPick(o)}
                aria-pressed={pick === o}
                className={`rounded-full border-2 px-4 py-2 text-lg font-semibold transition ${
                  pick === o ? 'border-soft bg-soft text-navy' : 'border-soft/40 hover:bg-soft/20'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
          {pick && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-lg text-mute">
              You chose <b className="text-white">{pick}</b>. Now argue the “why” to the class: which customer problem does it solve, and what risk comes with it?
            </motion.p>
          )}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative mt-8 overflow-hidden rounded-3xl border border-glow/30 bg-panel/70 py-8 text-center"
      >
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          {[10, 30, 50, 70, 90].map((x, i) => (
            <line key={x} x1={x} y1={i % 2 ? 0 : 40} x2="50" y2="20" stroke="#43E6E0" className="flow" style={{ strokeWidth: 1.5, opacity: 0.6 }} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="relative">
          <Globe2 className="mx-auto text-glow" size={44} />
          <h2 className="mt-2 text-4xl md:text-6xl font-black tracking-wide">Thank You</h2>
          <p className="mt-1 text-2xl font-bold text-glow">Questions &amp; Discussion</p>
        </div>
      </motion.div>
    </ScreenFrame>
  );
}
