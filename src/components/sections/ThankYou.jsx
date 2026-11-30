import { motion } from 'framer-motion';
import { CheckCircle2, HelpCircle, Sparkles, User } from 'lucide-react'; // Changed here
import { ScreenFrame, ScreenHeader } from '../ui';

export default function ThankYou() {
  return (
    <ScreenFrame>
      <ScreenHeader
        kicker="10 · Conclusion"
        title="Thank You!"
        subtitle="Questions & Answers Session"
      />

      <div className="flex flex-col items-center justify-center my-auto py-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-24 h-24 rounded-full bg-gradient-to-tr from-electric to-glow p-1 shadow-glow mb-6 flex items-center justify-center"
        >
          <div className="w-full h-full bg-navy rounded-full flex items-center justify-center text-glow">
            <Sparkles size={42} className="animate-pulse" />
          </div>
        </motion.div>

        <motion.h3 
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3"
        >
          The Future of Business is Digital.
        </motion.h3>

        <motion.p 
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-mute max-w-xl mb-8"
        >
          Thank you for your time, attention, and engagement. We are now open to any questions or thoughts you might have.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6 p-6 rounded-2xl border border-glow/30 bg-panel/70 backdrop-blur-md max-w-md w-full shadow-xl"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-electric/20 text-electric">
              <User size={24} />
            </div>
            <div className="text-left">
              <p className="text-xs text-mute uppercase tracking-wider font-semibold">Presenter</p>
              <p className="text-lg font-bold text-white">Esse Chaouch</p>
            </div>
          </div>

          <div className="h-10 w-px bg-slate-700 hidden sm:block"></div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-glow/20 text-glow">
              <HelpCircle size={24} /> {/* Updated icon usage */}
            </div>
            <div className="text-left">
              <p className="text-xs text-mute uppercase tracking-wider font-semibold">Discussion</p>
              <p className="text-lg font-bold text-white">Q&A Open</p>
            </div>
          </div>
        </motion.div>
      </div>
    </ScreenFrame>
  );
}