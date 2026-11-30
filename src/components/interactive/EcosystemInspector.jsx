import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Megaphone, CreditCard, Users, Boxes, Settings2, X, Database } from 'lucide-react';

const NODES = [
  {
    id: 'sales',
    label: 'Sales & Marketing',
    Icon: Megaphone,
    x: 50,
    y: 10,
    purpose: 'Attract, convert and retain customers through digital channels.',
    example: 'An online fashion brand runs targeted social ads and email campaigns, then tracks which ones lead to purchases.',
    value: 'Feeds the whole system with demand signals and customer data.',
  },
  {
    id: 'payments',
    label: 'Digital Payments',
    Icon: CreditCard,
    x: 88,
    y: 38,
    purpose: 'Collect money securely and instantly, in many currencies and methods.',
    example: 'A checkout accepts cards, mobile wallets and bank transfers, with fraud screening in the background.',
    value: 'Turns interest into revenue and triggers fulfilment automatically.',
  },
  {
    id: 'scm',
    label: 'Supply Chain & Inventory',
    Icon: Boxes,
    x: 74,
    y: 86,
    purpose: 'Track stock, suppliers and deliveries in real time.',
    example: 'When a product sells, stock levels update and a purchase order to the supplier is raised when inventory runs low.',
    value: 'Keeps promises made to customers and reduces waste and stock-outs.',
  },
  {
    id: 'ops',
    label: 'Internal Operations',
    Icon: Settings2,
    x: 26,
    y: 86,
    purpose: 'Run finance, HR, reporting and team collaboration on shared digital tools.',
    example: 'Orders flow automatically into accounting, and managers see live dashboards instead of monthly spreadsheets.',
    value: 'Cuts manual work and gives leaders one version of the truth.',
  },
  {
    id: 'crm',
    label: 'CRM',
    Icon: Users,
    x: 12,
    y: 38,
    purpose: 'Manage every customer relationship and interaction in one place.',
    example: 'A support agent sees a customer’s past orders and chats, and solves their issue without asking them to repeat themselves.',
    value: 'Builds loyalty and sends insight back to marketing and product teams.',
  },
];

const HUB = { x: 50, y: 52 };

export default function EcosystemInspector() {
  const [selected, setSelected] = useState(null);
  const node = NODES.find((n) => n.id === selected);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selIdx = NODES.findIndex((n) => n.id === selected);
  const neighbours = selIdx < 0 ? [] : [(selIdx + 1) % 5, (selIdx + 4) % 5];

  return (
    <div className="relative mx-auto h-[460px] w-full max-w-4xl rounded-3xl border border-glow/25 bg-panel/60 backdrop-blur-md">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {NODES.map((n, i) => {
          const next = NODES[(i + 1) % 5];
          const lit = selected && (n.id === selected || next.id === selected);
          return (
            <line
              key={`ring-${n.id}`}
              x1={n.x}
              y1={n.y}
              x2={next.x}
              y2={next.y}
              stroke={lit ? '#43E6E0' : '#2F80ED'}
              className={lit ? 'flow-fast' : 'flow'}
              style={{ strokeWidth: lit ? 3 : 1, opacity: selected && !lit ? 0.25 : 0.7 }}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
        {NODES.map((n) => {
          const lit = n.id === selected;
          return (
            <line
              key={`hub-${n.id}`}
              x1={HUB.x}
              y1={HUB.y}
              x2={n.x}
              y2={n.y}
              stroke={lit ? '#43E6E0' : '#9B8CFF'}
              className={lit ? 'flow-fast' : 'flow'}
              style={{ strokeWidth: lit ? 4 : 1.5, opacity: selected && !lit ? 0.25 : 0.8 }}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      <div
        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
        style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-soft bg-navy shadow-violet">
          <Database className="text-soft" size={34} />
        </div>
        <span className="mt-1 text-sm font-bold text-soft">Shared Data</span>
      </div>

      {NODES.map((n, i) => {
        const active = n.id === selected;
        const near = neighbours.includes(i);
        return (
          <button
            key={n.id}
            onClick={() => setSelected(n.id)}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 focus:outline-none"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            aria-label={`Inspect ${n.label}`}
          >
            <span
              className={`rounded-2xl border-2 p-3 transition ${
                active
                  ? 'border-glow bg-glow/30 shadow-glow'
                  : near
                  ? 'border-glow/70 bg-navy'
                  : 'border-glow/30 bg-navy hover:border-glow'
              }`}
            >
              <n.Icon size={30} className="text-glow" />
            </span>
            <span className="max-w-[9rem] text-center text-sm md:text-base font-bold leading-tight text-white">
              {n.label}
            </span>
          </button>
        );
      })}

      <AnimatePresence>
        {node && (
          <motion.div
            className="absolute inset-0 z-10 flex items-center justify-center rounded-3xl bg-navy/50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-label={node.label}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border-2 border-glow bg-panel p-6 shadow-glow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <node.Icon className="text-glow" size={36} />
                  <h3 className="text-2xl md:text-3xl font-extrabold">{node.label}</h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-lg p-2 hover:bg-electric/30"
                  aria-label="Close"
                >
                  <X />
                </button>
              </div>
              <dl className="mt-4 space-y-3 text-lg">
                <div>
                  <dt className="text-sm font-bold uppercase tracking-widest text-glow">Purpose</dt>
                  <dd>{node.purpose}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-widest text-electric">Real-world example</dt>
                  <dd>{node.example}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-widest text-soft">Systemic value</dt>
                  <dd>{node.value}</dd>
                </div>
              </dl>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
