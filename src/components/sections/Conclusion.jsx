import { motion } from 'framer-motion';
import { Network, ShieldCheck, Bot } from 'lucide-react';
import { ScreenFrame, ScreenHeader } from '../ui';
import Quiz from '../interactive/Quiz';

const TAKEAWAYS = [
  { Icon: Network, color: 'text-electric', title: 'Integration', text: 'E-business connects sales, payments, customers, supply chain and operations into one data-driven system.' },
  { Icon: ShieldCheck, color: 'text-warn', title: 'Risk management', text: 'Security, privacy and inclusion must be designed in from day one, not added later.' },
  { Icon: Bot, color: 'text-soft', title: 'Intelligent automation', text: 'AI adds speed and personalization, but works best with human oversight.' },
];

export default function Conclusion() {
  return (
    <ScreenFrame>
      <ScreenHeader kicker="08 · Conclusion" title="Key Takeaways & Knowledge Check" />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {TAKEAWAYS.map(({ Icon, color, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 }}
              className="flex gap-4 rounded-2xl border border-glow/25 bg-panel/80 p-4"
            >
              <Icon size={36} className={`${color} flex-none`} />
              <div>
                <h2 className="text-xl font-extrabold">{i + 1}. {title}</h2>
                <p className="text-lg text-mute">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="lg:col-span-3">
          <Quiz />
        </div>
      </div>
    </ScreenFrame>
  );
}
