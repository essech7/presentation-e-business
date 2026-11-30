import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Sparkles, LineChart, ShieldCheck, UserCheck, Scale, Lock, FileCheck } from 'lucide-react';
import { ScreenFrame, ScreenHeader } from '../ui';
import AIStoreSimulator from '../interactive/AIStoreSimulator';

const CAPS = [
  { label: 'Customer Service Chatbots', Icon: MessageSquare, text: 'Answer routine questions instantly, 24/7, and hand complex cases to a human.', ex: 'Order tracking and returns help' },
  { label: 'Personalization Engines', Icon: Sparkles, text: 'Learn from behaviour to suggest products and tailor content to each visitor.', ex: '“Customers like you also bought…”' },
  { label: 'Predictive Analytics', Icon: LineChart, text: 'Forecast demand, churn and prices from historical and live data.', ex: 'Restocking before a seasonal peak' },
  { label: 'Fraud Detection', Icon: ShieldCheck, text: 'Spot unusual transactions in real time and flag or block them.', ex: 'Card used in two countries within minutes' },
];

export function AIIntroScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="07 · Impact of AI"
        title="From Digital to Intelligent"
        subtitle="AI turns the data e-business produces into decisions and actions."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {CAPS.map(({ label, Icon, text, ex }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border-2 border-soft/50 bg-panel/80 p-6 shadow-violet"
          >
            <Icon size={42} className="text-soft" />
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold">{label}</h2>
            <p className="mt-2 text-lg md:text-xl">{text}</p>
            <p className="mt-3 text-base text-mute">e.g. {ex}</p>
          </motion.div>
        ))}
      </div>
    </ScreenFrame>
  );
}

export function AISimScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="07 · Impact of AI"
        title="AI Store Simulation"
        subtitle="Switch between three live scenarios and play with the inputs."
      />
      <AIStoreSimulator />
    </ScreenFrame>
  );
}

const PRINCIPLES = [
  { Icon: UserCheck, label: 'Human Oversight', text: 'People review high-impact decisions and can override the system.', color: 'text-glow' },
  { Icon: Scale, label: 'Bias Mitigation', text: 'Test models on diverse data so recommendations and decisions are fair across groups.', color: 'text-soft' },
  { Icon: Lock, label: 'Privacy', text: 'Minimise data, obtain consent and be transparent about how it is used.', color: 'text-electric' },
  { Icon: FileCheck, label: 'Accountability', text: 'Clear ownership: someone is responsible for outcomes and can explain them.', color: 'text-good' },
];

export function ResponsibleAIScreen() {
  const [sel, setSel] = useState(0);
  const p = PRINCIPLES[sel];
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="07 · Impact of AI"
        title="Responsible AI"
        subtitle="Intelligent systems still need human values. Select a principle."
      />
      <div className="grid gap-4 md:grid-cols-4">
        {PRINCIPLES.map(({ Icon, label, color }, i) => (
          <button
            key={label}
            onClick={() => setSel(i)}
            aria-pressed={i === sel}
            className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-5 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
              i === sel ? 'border-soft bg-soft/15 shadow-violet' : 'border-glow/20 bg-panel/80 hover:border-soft/60'
            }`}
          >
            <Icon size={40} className={color} />
            <span className="text-lg md:text-xl font-bold">{label}</span>
          </button>
        ))}
      </div>
      <motion.div
        key={sel}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-2xl border border-soft/40 bg-panel/80 p-6"
      >
        <h2 className={`flex items-center gap-3 text-2xl md:text-3xl font-extrabold ${p.color}`}>
          <p.Icon size={32} /> {p.label}
        </h2>
        <p className="mt-2 text-xl">{p.text}</p>
      </motion.div>
    </ScreenFrame>
  );
}
