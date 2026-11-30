import { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Clock, Zap, MousePointerClick, UserCheck, Bot, Building2 } from 'lucide-react';
import { ScreenFrame, ScreenHeader, Card } from '../ui';
import { usePresentation } from '../../PresentationContext';

const FEATURES = [
  { id: 'reach', label: 'Global Reach', Icon: Globe, role: 'Connects the business to customers, suppliers and partners in any country, with no physical presence needed.', example: 'A craft shop in Tunis sells to buyers in Canada.' },
  { id: '247', label: '24/7 Availability', Icon: Clock, role: 'Keeps the storefront and support open around the clock, across every time zone.', example: 'Customers order at 3 a.m. and get instant confirmation.' },
  { id: 'speed', label: 'Speed', Icon: Zap, role: 'Shortens the cycle from order to payment to delivery by removing manual steps.', example: 'An order triggers payment, stock update and shipping label in seconds.' },
  { id: 'interact', label: 'Interactivity', Icon: MousePointerClick, role: 'Lets customers search, compare, review and chat, turning one-way ads into two-way conversations.', example: 'Live chat, ratings and product configurators.' },
  { id: 'personal', label: 'Personalization', Icon: UserCheck, role: 'Uses customer data to tailor offers, content and prices to each person.', example: '“Recommended for you” and personalized email offers.' },
  { id: 'auto', label: 'Automation', Icon: Bot, role: 'Runs repetitive processes such as invoicing, restocking and notifications without human effort.', example: 'Automatic reorder when stock falls below a threshold.' },
];

const R = 36;
const CX = 50;
const CY = 50;
const pos = (i) => {
  const a = (-90 + i * 60) * (Math.PI / 180);
  return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
};

export default function Features() {
  const [sel, setSel] = useState('reach');
  const { reduced } = usePresentation();
  const idx = FEATURES.findIndex((f) => f.id === sel);
  const f = FEATURES[idx];
  const p = pos(idx);

  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="04 · Features"
        title="Six Core Pillars"
        subtitle="Select a pillar to see its role in the connected network."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {FEATURES.map(({ id, label, Icon }) => {
            const active = id === sel;
            return (
              <motion.button
                key={id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSel(id)}
                aria-pressed={active}
                className={`flex flex-col items-start gap-3 rounded-2xl border-2 p-5 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
                  active ? 'border-glow bg-glow/15 shadow-glow' : 'border-glow/20 bg-panel/80 hover:border-glow/60'
                }`}
              >
                <Icon size={34} className={active ? 'text-glow' : 'text-electric'} />
                <span className="text-lg md:text-xl font-bold">{label}</span>
              </motion.button>
            );
          })}
        </div>

        <Card className="p-5">
          <div className="relative mx-auto aspect-square w-full max-w-[340px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {FEATURES.map((ft, i) => {
                const q = pos(i);
                const lit = ft.id === sel;
                return (
                  <line
                    key={ft.id}
                    x1={CX}
                    y1={CY}
                    x2={q.x}
                    y2={q.y}
                    stroke={lit ? '#43E6E0' : '#2F80ED'}
                    strokeWidth={lit ? 1.2 : 0.4}
                    className={lit ? 'flow-fast' : 'flow'}
                    opacity={lit ? 1 : 0.4}
                  />
                );
              })}
              {FEATURES.map((ft, i) => {
                const q = pos(i);
                const lit = ft.id === sel;
                return (
                  <circle key={ft.id} cx={q.x} cy={q.y} r={lit ? 5.5 : 3.5} fill={lit ? '#43E6E0' : '#0D1B2A'} stroke="#43E6E0" strokeWidth="0.8" />
                );
              })}
              <circle cx={CX} cy={CY} r="9" fill="#0D1B2A" stroke="#9B8CFF" strokeWidth="1" />
              {!reduced && (
                <circle r="1.6" fill="#ffffff" key={sel}>
                  <animateMotion dur="1.4s" repeatCount="indefinite" path={`M${CX},${CY} L${p.x},${p.y}`} />
                </circle>
              )}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <Building2 className="text-soft" size={26} />
            </div>
          </div>
          <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
            <h3 className="flex items-center gap-2 text-2xl font-extrabold text-glow">
              <f.Icon /> {f.label}
            </h3>
            <p className="mt-1 text-lg">{f.role}</p>
            <p className="mt-1 text-base text-mute">Example: {f.example}</p>
          </motion.div>
        </Card>
      </div>
    </ScreenFrame>
  );
}
