import { motion } from 'framer-motion';

export function ScreenFrame({ children, className = '' }) {
  return (
    <div className={`h-full w-full overflow-y-auto thin-scroll px-8 md:px-14 pt-8 pb-28 flex flex-col gap-5 ${className}`}>
      {children}
    </div>
  );
}

export function ScreenHeader({ kicker, title, subtitle, accent = 'glow' }) {
  const color = accent === 'soft' ? 'text-soft' : accent === 'electric' ? 'text-electric' : 'text-glow';
  return (
    <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {kicker && <p className={`text-sm md:text-base font-bold uppercase tracking-[0.3em] ${color}`}>{kicker}</p>}
      <h1 className="mt-1 text-3xl md:text-5xl font-black tracking-tight leading-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-lg md:text-xl text-mute max-w-4xl">{subtitle}</p>}
    </motion.header>
  );
}

export function Card({ children, className = '', active = false, tone = 'glow', as: Tag = 'div', ...rest }) {
  const ring =
    tone === 'soft'
      ? active
        ? 'border-soft shadow-violet'
        : 'border-soft/25'
      : active
      ? 'border-glow shadow-glow'
      : 'border-cyan-500/20';
  return (
    <Tag className={`rounded-2xl bg-panel/80 backdrop-blur-md border ${ring} transition-all ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function Pill({ children, tone = 'glow', className = '' }) {
  const map = {
    glow: 'bg-glow/15 text-glow border-glow/40',
    soft: 'bg-soft/15 text-soft border-soft/40',
    good: 'bg-good/15 text-good border-good/40',
    warn: 'bg-warn/15 text-warn border-warn/40',
    bad: 'bg-bad/15 text-bad border-bad/40',
    electric: 'bg-electric/15 text-electric border-electric/40',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-sm font-bold ${map[tone]} ${className}`}>
      {children}
    </span>
  );
}

export function Bar({ value, tone = 'glow', label, note }) {
  const map = { glow: 'bg-glow', electric: 'bg-electric', soft: 'bg-soft', good: 'bg-good', warn: 'bg-warn', bad: 'bg-bad' };
  return (
    <div>
      <div className="flex justify-between text-base font-semibold">
        <span>{label}</span>
        <span className="text-mute">{note ?? `${value}%`}</span>
      </div>
      <div className="mt-1 h-3 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${map[tone]}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
