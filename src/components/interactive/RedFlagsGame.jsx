import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LockOpen, Timer, Tag, BadgeCheck, Link2, PhoneOff, FileText, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

const ITEMS = {
  url: { flag: true, title: 'Missing HTTPS', insight: 'The address starts with http://, not https://, so data sent to this site is not encrypted. Never enter card details on a page without a valid HTTPS connection.' },
  timer: { flag: true, title: 'Artificial urgency', insight: 'Countdown timers and “people are viewing” banners pressure you to decide before you can think. Scammers use urgency to bypass careful checking.' },
  price: { flag: true, title: 'Too good to be true', insight: 'A premium phone at about 95% off is a classic lure. Unrealistic prices are used to attract victims to fake stores.' },
  badge: { flag: true, title: 'Self-made trust badge', insight: 'Anyone can paste a “100% secure” image. Real trust marks link to the issuer and can be verified independently.' },
  pay: { flag: true, title: 'External payment link', insight: 'Sending customers to a shortened link or bank transfer outside the store removes card-network protections and makes refunds almost impossible.' },
  contact: { flag: true, title: 'Hidden contact information', insight: 'No company name, address or phone number means no accountability. Legitimate sellers make it easy to reach them.' },
  policy: { flag: false, title: 'Not a red flag', insight: 'A clear shipping and returns policy with a company address is a positive sign. Good thinking to check it, but this one is fine.' },
};
const TOTAL = Object.values(ITEMS).filter((i) => i.flag).length;

export default function RedFlagsGame() {
  const [found, setFound] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [last, setLast] = useState(null);
  const [secs, setSecs] = useState(299);

  useEffect(() => {
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 299)), 1000);
    return () => clearInterval(t);
  }, []);

  const click = (id) => {
    setLast(id);
    if (ITEMS[id].flag) setFound((f) => (f.includes(id) ? f : [...f, id]));
    else setWrong((w) => (w.includes(id) ? w : [...w, id]));
  };
  const reset = () => {
    setFound([]);
    setWrong([]);
    setLast(null);
  };

  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  const cls = (id) =>
    `rounded-lg border-2 border-dashed px-3 py-2 text-left transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
      found.includes(id)
        ? 'border-bad bg-bad/20'
        : wrong.includes(id)
        ? 'border-good bg-good/20'
        : last === id
        ? 'border-glow'
        : 'border-slate-400 hover:border-electric'
    }`;

  const insight = last ? ITEMS[last] : null;

  return (
    <div className="grid gap-5 lg:grid-cols-5">
      {/* mock storefront */}
      <div className="lg:col-span-3 overflow-hidden rounded-2xl border border-slate-500 bg-white text-slate-900 shadow-glow">
        <div className="flex items-center gap-2 bg-slate-200 px-3 py-2">
          <button onClick={() => click('url')} className={`${cls('url')} flex flex-1 items-center gap-2 bg-white`}>
            <LockOpen size={16} className="text-red-600" />
            <span className="truncate text-sm font-mono">http://mega-deals-outlet.shop/checkout</span>
          </button>
        </div>

        <div className="space-y-3 p-4">
          <button onClick={() => click('timer')} className={`${cls('timer')} w-full bg-yellow-100`}>
            <span className="flex items-center gap-2 font-bold">
              <Timer size={18} /> OFFER ENDS IN {mm}:{ss} · 37 people are viewing this right now!
            </span>
          </button>

          <div className="flex gap-4">
            <div className="flex h-24 w-24 flex-none items-center justify-center rounded-lg bg-slate-300 text-3xl">📱</div>
            <div className="flex-1">
              <h3 className="text-xl font-extrabold">Smartphone Pro Max 1TB</h3>
              <button onClick={() => click('price')} className={`${cls('price')} mt-1 inline-flex items-center gap-2 bg-white`}>
                <Tag size={16} />
                <span className="text-2xl font-black text-red-600">$49</span>
                <span className="text-slate-500 line-through">$999</span>
                <span className="rounded bg-red-600 px-2 text-sm font-bold text-white">-95%</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={() => click('badge')} className={`${cls('badge')} flex items-center gap-2 bg-green-50`}>
              <BadgeCheck size={18} className="text-green-600" /> <b>100% SECURE SHOP ✔</b>
            </button>
            <button onClick={() => click('policy')} className={`${cls('policy')} flex items-center gap-2 bg-white`}>
              <FileText size={18} /> Shipping &amp; Returns Policy (Acme Retail Ltd., 12 Market St.)
            </button>
          </div>

          <button onClick={() => click('pay')} className={`${cls('pay')} flex w-full items-center justify-center gap-2 bg-blue-600 text-white`}>
            <Link2 size={18} /> <b>PAY NOW → bit.ly/x9-pay-4u (bank transfer only)</b>
          </button>

          <button onClick={() => click('contact')} className={`${cls('contact')} flex w-full items-center gap-2 bg-slate-100`}>
            <PhoneOff size={16} /> <span className="text-sm">Contact: — · Company: — · Address: —</span>
          </button>
        </div>
      </div>

      {/* audit panel */}
      <div className="lg:col-span-2 space-y-4">
        <div className="rounded-2xl border border-glow/30 bg-panel/80 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xl font-extrabold">
              Flags found: <span className="text-glow">{found.length}</span> / {TOTAL}
            </p>
            <button onClick={reset} className="flex items-center gap-2 rounded-lg border border-glow/40 px-3 py-1.5 font-semibold hover:bg-electric/30">
              <RotateCcw size={16} /> Restart
            </button>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-navy">
            <div className="h-full bg-bad transition-all" style={{ width: `${(found.length / TOTAL) * 100}%` }} />
          </div>
          {found.length === TOTAL && (
            <p className="mt-3 rounded-lg bg-good/20 p-3 text-lg font-bold text-good">
              Full audit complete! Verify before you trust, and pay only through secure, traceable methods.
            </p>
          )}
        </div>

        <div className="min-h-[200px] rounded-2xl border border-glow/30 bg-panel/80 p-5">
          <AnimatePresence mode="wait">
            {insight ? (
              <motion.div key={last} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className={`flex items-center gap-2 text-sm font-bold uppercase tracking-widest ${insight.flag ? 'text-bad' : 'text-good'}`}>
                  {insight.flag ? <XCircle size={18} /> : <CheckCircle2 size={18} />}
                  {insight.flag ? 'Red flag' : 'Decoy'}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">{insight.title}</h3>
                <p className="mt-2 text-lg">{insight.insight}</p>
              </motion.div>
            ) : (
              <p key="empty" className="text-lg text-mute">
                Cybersecurity audit insights will appear here. Click a part of the storefront.
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
