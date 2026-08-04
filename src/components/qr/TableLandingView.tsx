import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Sparkles, ArrowRight, QrCode } from 'lucide-react';
import { useTableSessionStore } from '../../store/tableSessionStore';
import { FitnessLogo } from '../FitnessLogo';

export const TableLandingView: React.FC = () => {
  const { tableId, sessionToken, setActiveView } = useTableSessionStore();

  const customEase = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 text-[#051A24] flex flex-col justify-between p-6 md:p-12 relative overflow-hidden">
      {/* Background Soft Ambient Glow Circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Bar */}
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between z-10">
        <FitnessLogo size="md" showText={true} />

        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/80 shadow-sm">
          <QrCode className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-mono font-bold text-[#051A24]">
            TABLE #{tableId}
          </span>
        </div>
      </div>

      {/* Main Glassmorphism Welcome Card */}
      <div className="w-full max-w-xl mx-auto my-auto py-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: customEase }}
          className="bg-white/80 backdrop-blur-xl rounded-[36px] md:rounded-[44px] p-8 md:p-12 border border-slate-200/80 shadow-[0_20px_60px_rgba(5,26,36,0.06)] text-center relative overflow-hidden"
        >
          {/* Subtle Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-emerald-200/60 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>INSTANT DIGITAL QR ORDERING</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: customEase }}
            className="font-serif text-3xl md:text-5xl font-bold text-[#051A24] tracking-tight mb-3 leading-tight"
          >
            Welcome to <br className="hidden sm:block" />
            Fitness Juice Bar
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: customEase }}
            className="text-base md:text-lg text-emerald-700 font-semibold mb-8"
          >
            Table {tableId} detected automatically.
          </motion.p>

          {/* 3 Status Check Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: customEase }}
            className="bg-slate-50/90 rounded-3xl p-5 mb-8 border border-slate-100 space-y-3.5 text-left text-xs md:text-sm text-[#051A24] font-medium"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="font-semibold">Table #{tableId} Verified</span>
              </div>
              <span className="text-[11px] font-mono bg-white px-2.5 py-1 rounded-full text-slate-500 border border-slate-200">
                ACTIVE
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200/60 pt-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="font-semibold">Direct Self-Service Ready</span>
              </div>
              <span className="text-[11px] text-emerald-700 font-bold bg-emerald-100/70 px-2 py-0.5 rounded-md">
                NO LOGIN
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200/60 pt-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                <span className="font-semibold">Est. Preparation Time</span>
              </div>
              <span className="font-bold text-[#051A24]">~6-8 mins</span>
            </div>
          </motion.div>

          {/* Large Primary Action Button */}
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: customEase }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveView('menu')}
            className="w-full bg-[#051A24] hover:bg-emerald-700 text-white font-bold text-base py-4 md:py-5 px-8 rounded-full shadow-[0_10px_30px_rgba(5,26,36,0.18)] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>Start Ordering</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          {/* Anonymous Session Footnote */}
          <p className="text-[11px] text-slate-400 mt-5 font-mono">
            Anonymous Session ID: {sessionToken} • No account required
          </p>
        </motion.div>
      </div>

      {/* Footer Copyright Note */}
      <div className="w-full max-w-4xl mx-auto text-center text-xs text-slate-400 z-10">
        Fitness Juice Bar Digital Self-Service • Table #{tableId}
      </div>
    </div>
  );
};

export default TableLandingView;
