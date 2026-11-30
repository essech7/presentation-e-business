import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Lock, Cpu, Swords, HeartOff, Unplug } from 'lucide-react';
import { ScreenFrame, ScreenHeader } from '../ui';
import RedFlagsGame from '../interactive/RedFlagsGame';

const RISKS = [
  { id: 'cyber', label: 'Cybersecurity Threats', Icon: ShieldAlert, color: 'text-bad', text: 'Phishing, malware and data breaches target online businesses and their customers.', fix: 'Mitigation: encryption, multi-factor authentication, staff training, regular updates.' },
  { id: 'privacy', label: 'Privacy', Icon: Lock, color: 'text-warn', text: 'Collecting customer data creates legal and ethical duties to protect it and use it fairly.', fix: 'Mitigation: collect only what is needed, get consent, follow data-protection laws.' },
  { id: 'dependence', label: 'Technology Dependence', Icon: Cpu, color: 'text-electric', text: 'Outages, bugs or a provider failure can stop sales and operations.', fix: 'Mitigation: backups, redundancy, tested recovery plans.' },
  { id: 'competition', label: 'Competition', Icon: Swords, color: 'text-glow', text: 'Online, rivals are one click away and prices are easy to compare.', fix: 'Mitigation: differentiate through service, brand and unique value.' },
  { id: 'touch', label: 'Reduced Human Touch', Icon: HeartOff, color: 'text-soft', text: 'Fully automated service can feel impersonal and weaken relationships.', fix: 'Mitigation: make it easy to reach a real person for complex or sensitive issues.' },
  { id: 'divide', label: 'Digital Divide', Icon: Unplug, color: 'text-good', text: 'People without reliable access, devices or skills are left out of digital markets.', fix: 'Mitigation: keep alternative channels and design for accessibility.' },
];

export function RisksScreen() {
  const [open, setOpen] = useState(null);
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="06 · Inconveniences & Risks"
        title="The Other Side of the Click"
        subtitle="Every opportunity carries risks. Click a card to see how organizations respond."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {RISKS.map(({ id, label, Icon, color, text, fix }, i) => {
          const isOpen = open === id;
          return (
            <motion.button
              key={id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setOpen(isOpen ? null : id)}
              aria-expanded={isOpen}
              className={`rounded-2xl border-2 bg-panel/80 p-5 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
                isOpen ? 'border-glow shadow-glow' : 'border-glow/20 hover:border-glow/60'
              }`}
            >
              <Icon size={36} className={color} />
              <h2 className="mt-2 text-xl md:text-2xl font-extrabold">{label}</h2>
              <p className="mt-1 text-lg">{text}</p>
              <AnimatePresence>
                {isOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 overflow-hidden rounded-lg bg-glow/10 p-3 text-base font-semibold text-glow"
                  >
                    {fix}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </ScreenFrame>
  );
}

export function RedFlagsScreen() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="06 · Inconveniences & Risks"
        title="Spot the Red Flags"
        subtitle="This store looks tempting. Click everything that seems suspicious (there are six red flags and one decoy)."
      />
      <RedFlagsGame />
    </ScreenFrame>
  );
}
