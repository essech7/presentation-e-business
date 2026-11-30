import { motion } from 'framer-motion';
import { Store, TrendingUp, Smile, BarChart3 } from 'lucide-react';
import { ScreenFrame, ScreenHeader } from '../ui';
import StrategySimulator from '../interactive/StrategySimulator';

const BENEFITS = [
  { label: 'Wider Markets', Icon: Store, color: 'text-electric', text: 'Reach customers far beyond a local catchment area at a fraction of the cost of opening new stores.', example: 'A small producer finds buyers in dozens of countries.' },
  { label: 'Operational Efficiency', Icon: TrendingUp, color: 'text-glow', text: 'Automating orders, invoices and stock updates reduces errors, delays and manual workload.', example: 'Orders flow straight into accounting with no re-typing.' },
  { label: 'Convenience', Icon: Smile, color: 'text-soft', text: 'Customers buy, compare and get support when and where it suits them.', example: 'Order on a phone during a commute.' },
  { label: 'Data-Driven Decisions', Icon: BarChart3, color: 'text-good', text: 'Every click and purchase produces data that guides pricing, stock and marketing choices.', example: 'Dashboards reveal best-selling products by region.' },
];

export function BenefitsScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="05 · Advantages"
        title="Core Benefits"
        subtitle="Why organizations invest in going digital."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {BENEFITS.map(({ label, Icon, color, text, example }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-glow/25 bg-panel/80 p-6 backdrop-blur-md"
          >
            <Icon size={42} className={color} />
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold">{label}</h2>
            <p className="mt-2 text-lg md:text-xl">{text}</p>
            <p className="mt-3 text-base text-mute">Example: {example}</p>
          </motion.div>
        ))}
      </div>
    </ScreenFrame>
  );
}

export function SimulatorScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="05 · Advantages"
        title="The Business Choice"
        subtitle="Café Lumière is a local bakery serving about 200 customers a day. Which strategy would you pick?"
      />
      <StrategySimulator />
    </ScreenFrame>
  );
}
