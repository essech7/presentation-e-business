import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';

const QUESTIONS = [
  {
    q: 'Which statement best describes the relationship between e-commerce and e-business?',
    options: [
      'They are exactly the same thing.',
      'E-commerce covers online transactions; e-business also includes supply chain, CRM and internal operations.',
      'E-business only applies to companies without a physical shop.',
      'E-commerce is broader than e-business.',
    ],
    answer: 1,
    why: 'E-commerce is the buying and selling part. E-business is the wider use of digital technology across the whole organization, so e-commerce is a subset of it.',
  },
  {
    q: 'A shop uses a “Only 3 minutes left!” timer, an unverifiable security badge and an external bank-transfer link. What is this mainly an example of?',
    options: [
      'Good personalization',
      'Cybersecurity red flags',
      'Efficient automation',
      'Omnichannel strategy',
    ],
    answer: 1,
    why: 'Artificial urgency, self-made trust badges and payments outside the store are classic signs of a fraudulent site.',
  },
  {
    q: 'In responsible AI, why do fraud-detection systems usually let a person review flagged transactions?',
    options: [
      'Because AI cannot process payments.',
      'To make decisions slower on purpose.',
      'Human oversight provides accountability and catches errors or bias.',
      'Because laws forbid using AI in e-business.',
    ],
    answer: 2,
    why: 'Human oversight keeps someone accountable for high-impact decisions and can correct false alarms or biased outcomes.',
  },
];

export default function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUESTIONS[i];
  const answered = picked !== null;

  const choose = (idx) => {
    if (answered) return;
    setPicked(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (i + 1 >= QUESTIONS.length) setDone(true);
    else {
      setI(i + 1);
      setPicked(null);
    }
  };
  const restart = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const msg = score === 3 ? 'Perfect score!' : score === 2 ? 'Well done!' : 'Good effort. Review and try again.';
    return (
      <div className="rounded-2xl border-2 border-glow bg-panel/80 p-6 text-center shadow-glow">
        <p className="text-sm font-bold uppercase tracking-widest text-glow">Knowledge check complete</p>
        <p className="mt-2 text-6xl font-black">
          {score}
          <span className="text-mute">/{QUESTIONS.length}</span>
        </p>
        <p className="mt-2 text-2xl font-bold">{msg}</p>
        <button
          onClick={restart}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3 text-lg font-bold hover:bg-glow hover:text-navy"
        >
          <RotateCcw size={20} /> Restart quiz
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-glow/30 bg-panel/80 p-5">
      <div className="flex items-center justify-between text-sm font-bold uppercase tracking-widest text-glow">
        <span>Question {i + 1} / {QUESTIONS.length}</span>
        <span>Score: {score}</span>
      </div>
      <h3 className="mt-2 text-xl md:text-2xl font-extrabold">{q.q}</h3>
      <div className="mt-4 grid gap-3">
        {q.options.map((o, idx) => {
          const isAnswer = answered && idx === q.answer;
          const isWrong = answered && idx === picked && idx !== q.answer;
          return (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.99 }}
              onClick={() => choose(idx)}
              disabled={answered}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-lg transition focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/60 ${
                isAnswer
                  ? 'border-good bg-good/15'
                  : isWrong
                  ? 'border-bad bg-bad/15'
                  : 'border-glow/25 bg-navy hover:border-glow disabled:opacity-60'
              }`}
            >
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-electric text-base font-black">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1">{o}</span>
              {isAnswer && <CheckCircle2 className="text-good" />}
              {isWrong && <XCircle className="text-bad" />}
            </motion.button>
          );
        })}
      </div>
      {answered && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <p className={`text-lg font-bold ${picked === q.answer ? 'text-good' : 'text-bad'}`}>
            {picked === q.answer ? 'Correct!' : 'Not quite.'}
          </p>
          <p className="text-lg text-mute">{q.why}</p>
          <button
            onClick={next}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-2 text-lg font-bold hover:bg-glow hover:text-navy"
          >
            {i + 1 >= QUESTIONS.length ? 'See results' : 'Next question'} <ArrowRight size={18} />
          </button>
        </motion.div>
      )}
    </div>
  );
}
