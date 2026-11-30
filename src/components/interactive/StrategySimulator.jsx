import { useState } from 'react';
import { motion } from 'framer-motion';
import { Store, Network, RotateCcw, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Card } from '../ui';

const STRATEGIES = {
  A: {
    name: 'Strategy A',
    title: 'Physical Channel Only',
    Icon: Store,
    color: '#FFBE69',
    metrics: { reach: 25, overhead: 75, scalability: 30, upfront: 30, risk: 25 },
    base: 200,
    growth: 0.004,
    pros: ['Low technology investment', 'Personal, face-to-face service', 'Few cyber-risks'],
    cons: ['Limited to local customers', 'High fixed costs (rent, staff)', 'Hard to scale quickly'],
  },
  B: {
    name: 'Strategy B',
    title: 'Omnichannel Digital Expansion',
    Icon: Network,
    color: '#43E6E0',
    metrics: { reach: 90, overhead: 45, scalability: 90, upfront: 70, risk: 65 },
    base: 200,
    growth: 0.07,
    pros: ['Customers beyond the neighbourhood', 'Scales without new premises', 'Data to guide decisions'],
    cons: ['Upfront investment in tech and logistics', 'Exposure to cyber-risk and privacy duties', 'Stronger online competition'],
  },
};

const METRICS = [
  { key: 'reach', label: 'Customer Reach', hint: 'higher = more customers reachable' },
  { key: 'overhead', label: 'Overhead (fixed costs)', hint: 'higher = heavier ongoing costs' },
  { key: 'scalability', label: 'Scalability', hint: 'higher = grows easily' },
  { key: 'upfront', label: 'Upfront Investment', hint: 'higher = more money needed first' },
  { key: 'risk', label: 'Risk Exposure', hint: 'higher = more cyber/privacy/competition risk' },
];

function Bar({ label, hint, value, color, ghost }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-base md:text-lg font-semibold">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="relative mt-1 h-4 overflow-hidden rounded-full bg-navy">
        {ghost !== undefined && (
          <div className="absolute inset-y-0 left-0 rounded-full bg-white/20" style={{ width: `${ghost}%` }} />
        )}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <p className="mt-0.5 text-xs text-mute">{hint}</p>
    </div>
  );
}

export default function StrategySimulator() {
  const [choice, setChoice] = useState(null);
  const [compare, setCompare] = useState(false);
  const [month, setMonth] = useState(12);

  const reset = () => {
    setChoice(null);
    setCompare(false);
    setMonth(12);
  };

  const customers = (s) => Math.round(s.base * (1 + s.growth * month * (s === STRATEGIES.B ? 1 : 1)));
  const other = choice === 'A' ? 'B' : 'A';
  const shown = choice ? (compare ? ['A', 'B'] : [choice]) : [];

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-2">
        {Object.entries(STRATEGIES).map(([k, s]) => {
          const active = choice === k;
          return (
            <motion.button
              key={k}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setChoice(k)}
              aria-pressed={active}
              className={`rounded-2xl border-2 p-5 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
                active ? 'bg-panel shadow-glow' : 'border-glow/20 bg-panel/70 hover:border-glow/60'
              }`}
              style={active ? { borderColor: s.color } : undefined}
            >
              <div className="flex items-center gap-3">
                <s.Icon size={36} style={{ color: s.color }} />
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest" style={{ color: s.color }}>
                    {s.name}
                  </p>
                  <h2 className="text-xl md:text-2xl font-extrabold">{s.title}</h2>
                </div>
              </div>
              <p className="mt-2 text-lg text-mute">
                {k === 'A'
                  ? 'Keep one shop and invest in the in-store experience.'
                  : 'Add a website, mobile app, delivery partners and social selling alongside the shop.'}
              </p>
            </motion.button>
          );
        })}
      </div>

      {!choice && (
        <p className="mt-8 text-center text-xl font-semibold text-glow">
          Pick a strategy to reveal the live metrics.
        </p>
      )}

      {choice && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-3 text-lg font-semibold">
              Months after launch: <span className="text-glow">{month}</span>
              <input
                type="range"
                min="0"
                max="24"
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="w-48 accent-cyan-300"
                aria-label="Months after launch"
              />
            </label>
            <button
              onClick={() => setCompare((c) => !c)}
              className="rounded-xl border border-glow/40 bg-panel px-4 py-2 font-semibold hover:bg-electric/30"
            >
              {compare ? 'Hide' : 'Compare with'} Strategy {other}
            </button>
            <button
              onClick={reset}
              className="flex items-center gap-2 rounded-xl border border-glow/40 bg-panel px-4 py-2 font-semibold hover:bg-electric/30"
            >
              <RotateCcw size={18} /> Reset
            </button>
          </div>

          <div className={`grid gap-5 ${shown.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {shown.map((k) => {
              const s = STRATEGIES[k];
              const ghost = shown.length === 1 ? undefined : undefined;
              return (
                <Card key={k} className="p-5">
                  <h3 className="text-xl font-extrabold" style={{ color: s.color }}>
                    {s.name}: {s.title}
                  </h3>
                  <p className="mb-3 text-lg">
                    Projected daily customers: <b className="text-2xl text-white">{customers(s)}</b>
                  </p>
                  <div className="grid gap-x-8 sm:grid-cols-2">
                    {METRICS.map((m) => (
                      <Bar key={m.key} label={m.label} hint={m.hint} value={s.metrics[m.key]} color={s.color} ghost={ghost} />
                    ))}
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-2 font-bold text-good">
                        <ThumbsUp size={18} /> Strengths
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-base">
                        {s.pros.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 font-bold text-warn">
                        <ThumbsDown size={18} /> Trade-offs
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-base">
                        {s.cons.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-mute">
            Fictional, illustrative figures for classroom discussion. There is no universally “right” answer: it depends on goals, budget and risk appetite.
          </p>
        </motion.div>
      )}
    </div>
  );
}
