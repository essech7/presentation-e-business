import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, TrendingUp, ShieldAlert, Check, Ban, Eye } from 'lucide-react';

const TABS = [
  { id: 'rec', label: 'A · Recommendations', Icon: Wand2 },
  { id: 'forecast', label: 'B · Demand Forecast', Icon: TrendingUp },
  { id: 'fraud', label: 'C · Fraud Detection', Icon: ShieldAlert },
];

/* ---------- Scenario A ---------- */
const INTENTS = ['Running', 'Home office', 'Gaming', 'Gift'];
const CATALOG = [
  { name: 'Trail running shoes', e: '👟', tags: ['Running'] },
  { name: 'GPS sports watch', e: '⌚', tags: ['Running', 'Gift'] },
  { name: 'Ergonomic chair', e: '🪑', tags: ['Home office'] },
  { name: '4K monitor', e: '🖥️', tags: ['Home office', 'Gaming'] },
  { name: 'Mechanical keyboard', e: '⌨️', tags: ['Home office', 'Gaming'] },
  { name: 'Gaming headset', e: '🎧', tags: ['Gaming', 'Gift'] },
  { name: 'Water bottle', e: '🧴', tags: ['Running', 'Gift'] },
  { name: 'Gift card', e: '🎁', tags: ['Gift'] },
];

function Recommender() {
  const [tags, setTags] = useState(['Running']);
  const toggle = (t) => setTags((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const ranked = useMemo(
    () =>
      CATALOG.map((p) => ({ ...p, score: p.tags.filter((t) => tags.includes(t)).length }))
        .filter((p) => p.score > 0)
        .sort((a, b) => b.score - a.score),
    [tags]
  );
  return (
    <div>
      <p className="text-lg">Choose what the shopper is interested in. The engine matches tags to products:</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {INTENTS.map((t) => (
          <button
            key={t}
            onClick={() => toggle(t)}
            aria-pressed={tags.includes(t)}
            className={`rounded-full border-2 px-5 py-2 text-lg font-bold transition ${
              tags.includes(t) ? 'border-soft bg-soft text-navy' : 'border-soft/50 hover:bg-soft/20'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <h3 className="mt-5 text-xl font-extrabold text-soft">Recommended for you</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence>
          {ranked.length === 0 && <p className="text-mute">Pick at least one interest to get suggestions.</p>}
          {ranked.map((p) => (
            <motion.div
              layout
              key={p.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="rounded-xl border border-soft/40 bg-navy p-4"
            >
              <div className="text-4xl">{p.e}</div>
              <p className="mt-1 font-bold">{p.name}</p>
              <p className="text-sm text-mute">Match score: {p.score}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Scenario B ---------- */
const HISTORY = [38, 41, 40, 44, 47, 52]; // weeks 1-6
const BASE = 52;

function Forecast() {
  const [promo, setPromo] = useState(0); // % uplift
  const [stock, setStock] = useState(300);
  const forecast = useMemo(() => {
    const out = [];
    let v = BASE;
    for (let i = 0; i < 6; i++) {
      v = v * 1.04;
      out.push(Math.round(v * (1 + promo / 100)));
    }
    return out;
  }, [promo]);
  const total = forecast.reduce((a, b) => a + b, 0);
  const all = [...HISTORY, ...forecast];
  const max = Math.max(...all, 1) * 1.1;
  const W = 600;
  const H = 220;
  const x = (i) => 20 + (i * (W - 40)) / (all.length - 1);
  const y = (v) => H - 20 - (v / max) * (H - 40);
  const path = (arr, off) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i + off)},${y(v)}`).join(' ');
  const bridge = `M${x(HISTORY.length - 1)},${y(HISTORY[HISTORY.length - 1])} L${x(HISTORY.length)},${y(forecast[0])}`;
  const short = total > stock;

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-xl bg-navy" role="img" aria-label="Demand forecast chart">
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="20" x2={W - 20} y1={H - 20 - g * (H - 40)} y2={H - 20 - g * (H - 40)} stroke="#CBD5E1" strokeOpacity="0.15" />
          ))}
          <path d={path(HISTORY, 0)} fill="none" stroke="#2F80ED" strokeWidth="3" />
          <path d={bridge} fill="none" stroke="#9B8CFF" strokeWidth="3" strokeDasharray="6 6" />
          <path d={path(forecast, HISTORY.length)} fill="none" stroke="#9B8CFF" strokeWidth="3" strokeDasharray="6 6" />
          {all.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="4" fill={i < HISTORY.length ? '#2F80ED' : '#9B8CFF'} />
          ))}
          <text x="24" y="16" fill="#CBD5E1" fontSize="13">Units / week</text>
          <text x={x(1)} y={H - 4} fill="#2F80ED" fontSize="13">Past 6 weeks</text>
          <text x={x(8)} y={H - 4} fill="#9B8CFF" fontSize="13">AI forecast, next 6 weeks</text>
        </svg>
      </div>
      <div className="space-y-4">
        <label className="block text-lg font-semibold">
          Promotion uplift: <span className="text-soft">+{promo}%</span>
          <input type="range" min="0" max="50" step="5" value={promo} onChange={(e) => setPromo(+e.target.value)} className="mt-1 w-full accent-violet-400" />
        </label>
        <label className="block text-lg font-semibold">
          Units in stock: <span className="text-glow">{stock}</span>
          <input type="range" min="100" max="600" step="25" value={stock} onChange={(e) => setStock(+e.target.value)} className="mt-1 w-full accent-cyan-300" />
        </label>
        <div className={`rounded-xl border-2 p-4 ${short ? 'border-warn bg-warn/10' : 'border-good bg-good/10'}`}>
          <p className="text-lg">Forecast demand (6 wks): <b>{total}</b> units</p>
          <p className={`mt-1 text-xl font-extrabold ${short ? 'text-warn' : 'text-good'}`}>
            {short ? `Restock ${total - stock} units now` : 'Stock is sufficient'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Scenario C ---------- */
const TXNS = [
  { id: 1, who: 'Amara', desc: 'Groceries · Lagos', amt: 42, risk: 5 },
  { id: 2, who: 'Amara', desc: 'Laptop · new device · Vilnius', amt: 2899, risk: 94 },
  { id: 3, who: 'Jean', desc: 'Subscription · Paris', amt: 12, risk: 3 },
  { id: 4, who: 'Jean', desc: '9 gift cards in 2 minutes', amt: 1350, risk: 88 },
  { id: 5, who: 'Lena', desc: 'Train ticket · Berlin', amt: 68, risk: 8 },
  { id: 6, who: 'Lena', desc: 'Electronics · usual store', amt: 540, risk: 55 },
];

function Fraud() {
  const [threshold, setThreshold] = useState(70);
  const [decisions, setDecisions] = useState({});
  const flagged = (t) => t.risk >= threshold;
  const decide = (id, d) => setDecisions((x) => ({ ...x, [id]: d }));

  return (
    <div>
      <label className="block text-lg font-semibold">
        Alert sensitivity: flag transactions with risk score ≥ <span className="text-bad">{threshold}</span>
        <input type="range" min="30" max="95" value={threshold} onChange={(e) => setThreshold(+e.target.value)} className="mt-1 w-full max-w-md accent-red-400" />
      </label>
      <p className="mt-1 text-sm text-mute">Lower = more alerts (more false alarms). Higher = fewer alerts (more missed fraud).</p>
      <ul className="mt-4 space-y-2">
        {TXNS.map((t) => {
          const f = flagged(t);
          const d = decisions[t.id];
          return (
            <li key={t.id} className={`flex flex-wrap items-center gap-3 rounded-xl border-2 p-3 ${f ? 'border-bad bg-bad/10' : 'border-glow/20 bg-navy'}`}>
              <div className="min-w-[10rem] flex-1">
                <p className="text-lg font-bold">{t.who} · ${t.amt.toLocaleString()}</p>
                <p className="text-base text-mute">{t.desc}</p>
              </div>
              <span className="rounded-full bg-navy px-3 py-1 text-sm font-bold">Risk {t.risk}</span>
              {f ? (
                d ? (
                  <span className={`font-bold ${d === 'block' ? 'text-bad' : 'text-good'}`}>
                    {d === 'block' ? 'Blocked by analyst' : 'Approved by analyst'}
                  </span>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => decide(t.id, 'block')} className="flex items-center gap-1 rounded-lg bg-bad px-3 py-1.5 font-bold text-navy"><Ban size={16} /> Block</button>
                    <button onClick={() => decide(t.id, 'ok')} className="flex items-center gap-1 rounded-lg bg-good px-3 py-1.5 font-bold text-navy"><Check size={16} /> Approve</button>
                  </div>
                )
              ) : (
                <span className="flex items-center gap-1 text-good"><Check size={16} /> Auto-approved</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 flex items-center gap-2 text-base text-soft">
        <Eye size={18} /> Notice the human in the loop: the AI flags, a person decides.
      </p>
    </div>
  );
}

export default function AIStoreSimulator() {
  const [tab, setTab] = useState('rec');
  return (
    <div className="rounded-3xl border border-soft/40 bg-panel/70 p-5 backdrop-blur-md">
      <div role="tablist" className="mb-5 flex flex-wrap gap-3">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-xl border-2 px-4 py-2 text-lg font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
              tab === id ? 'border-soft bg-soft text-navy shadow-violet' : 'border-soft/40 hover:bg-soft/20'
            }`}
          >
            <Icon size={20} /> {label}
          </button>
        ))}
      </div>
      {tab === 'rec' && <Recommender />}
      {tab === 'forecast' && <Forecast />}
      {tab === 'fraud' && <Fraud />}
    </div>
  );
}
