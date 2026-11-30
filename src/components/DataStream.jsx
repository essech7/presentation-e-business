// Continuous "digital data stream" metaphor: glowing packets travelling across every screen.
const LANES = [
  { top: '12%', delay: 0, dur: 9 },
  { top: '27%', delay: 3, dur: 12 },
  { top: '44%', delay: 6, dur: 10 },
  { top: '63%', delay: 1.5, dur: 13 },
  { top: '78%', delay: 4.5, dur: 11 },
  { top: '91%', delay: 8, dur: 9.5 },
];

export default function DataStream() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {LANES.map((l, i) => (
        <span
          key={i}
          className="stream-packet"
          style={{ top: l.top, animationDelay: `${l.delay}s`, animationDuration: `${l.dur}s`, opacity: 0.55 }}
        />
      ))}
    </div>
  );
}
