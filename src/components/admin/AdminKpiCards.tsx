import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, ShoppingBag, Clock, CheckCircle2, AlertTriangle, Star, Flame, Users, Zap } from 'lucide-react';

export const AdminKpiCards: React.FC = () => {
  return (
    <div className="relative w-full mb-8 space-y-4">
      {/* Primary 4 Operational Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {/* Card 1: Today's QR Scans */}
        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] flex flex-col justify-between relative overflow-hidden group hover:border-emerald-200 transition-all"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                TODAY'S QR SCANS
              </span>
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <QrCode className="w-5 h-5" />
              </div>
            </div>

            <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight mb-1">
              248 Scans
            </h3>

            <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              ⚡ 94% Table Conversion Rate
            </p>
          </div>

          <div className="mt-4 h-10 w-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 200 40">
              <path
                d="M 0 35 Q 25 30 50 15 T 100 25 T 150 10 T 200 5"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="200" cy="5" r="4" fill="#10B981" />
            </svg>
          </div>
        </motion.div>

        {/* Card 2: Orders Today */}
        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] flex flex-col justify-between relative overflow-hidden group hover:border-sky-200 transition-all"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                ORDERS TODAY
              </span>
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-5 h-5" />
              </div>
            </div>

            <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight mb-1">
              84 Orders
            </h3>

            <p className="text-xs font-semibold text-sky-600">
              312 Drinks Bottled & Served
            </p>
          </div>

          <div className="mt-4 h-10 w-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 200 40">
              <path
                d="M 0 30 Q 30 20 60 32 T 120 15 T 160 25 T 200 12"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="200" cy="12" r="4" fill="#0284C7" />
            </svg>
          </div>
        </motion.div>

        {/* Card 3: Avg Kitchen Wait Time */}
        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] flex flex-col justify-between relative overflow-hidden group hover:border-amber-200 transition-all"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                AVG WAIT TIME
              </span>
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
            </div>

            <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight mb-1">
              6m 15s
            </h3>

            <div className="flex items-center gap-1 text-xs font-semibold text-amber-600">
              <Zap className="w-3.5 h-3.5" />
              <span>Fast Kitchen Prep Target &lt;8m</span>
            </div>
          </div>

          <div className="mt-4 h-10 w-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 200 40">
              <path
                d="M 0 25 Q 40 35 80 18 T 130 28 T 170 12 T 200 20"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="200" cy="20" r="4" fill="#D97706" />
            </svg>
          </div>
        </motion.div>

        {/* Card 4: Customer Satisfaction Rating */}
        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] flex flex-col justify-between relative overflow-hidden group hover:border-purple-200 transition-all"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                CUSTOMER RATING
              </span>
              <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                <Star className="w-5 h-5 fill-purple-600" />
              </div>
            </div>

            <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight mb-1">
              4.9 / 5.0
            </h3>

            <p className="text-xs font-semibold text-purple-600">
              Based on 860+ table QR reviews
            </p>
          </div>

          <div className="mt-4 h-10 w-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 200 40">
              <path
                d="M 0 32 Q 35 25 70 30 T 130 14 T 170 20 T 200 8"
                fill="none"
                stroke="#9333EA"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="200" cy="8" r="4" fill="#9333EA" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Secondary Operational Telemetry Pills Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-sans">
        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <div>
            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Ready for Pickup</span>
            <span className="font-extrabold text-slate-900">5 Orders Counter</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-3">
          <Flame className="w-4 h-4 text-rose-500 shrink-0" />
          <div>
            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Peak Hour</span>
            <span className="font-extrabold text-slate-900">11:00 AM - 1:00 PM</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-3">
          <Users className="w-4 h-4 text-sky-600 shrink-0" />
          <div>
            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">VIP Subscriptions</span>
            <span className="font-extrabold text-slate-900">342 Members</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
          <div>
            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Low Stock Alerts</span>
            <span className="font-extrabold text-slate-900">2 Products Low</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-2xs flex items-center gap-3 col-span-2 sm:col-span-1">
          <QrCode className="w-4 h-4 text-purple-600 shrink-0" />
          <div>
            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Active QR Tables</span>
            <span className="font-extrabold text-slate-900">16 / 20 Tables</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminKpiCards;
