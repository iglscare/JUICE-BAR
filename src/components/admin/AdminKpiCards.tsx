import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode,
  ShoppingBag,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Star,
  Flame,
  Users,
  Zap,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Sparkles,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';

interface KpiData {
  scans: { value: string; trend: string; rate: string; path: string; area: string; endX: number; endY: number };
  orders: { value: string; trend: string; detail: string; path: string; area: string; endX: number; endY: number };
  wait: { value: string; trend: string; target: string; path: string; area: string; endX: number; endY: number };
  rating: { value: string; trend: string; reviews: string; path: string; area: string; endX: number; endY: number };
}

type Period = 'today' | '7d' | '30d';

const PERIOD_DATA: Record<Period, KpiData> = {
  today: {
    scans: {
      value: '248 Scans',
      trend: '+18.4%',
      rate: '94% Table Conversion Rate',
      path: 'M 0 35 Q 25 28 50 16 T 100 22 T 150 10 T 200 6',
      area: 'M 0 35 Q 25 28 50 16 T 100 22 T 150 10 T 200 6 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 6,
    },
    orders: {
      value: '84 Orders',
      trend: '+12.6%',
      detail: '312 Drinks Bottled & Served',
      path: 'M 0 32 Q 30 22 60 30 T 120 14 T 160 22 T 200 10',
      area: 'M 0 32 Q 30 22 60 30 T 120 14 T 160 22 T 200 10 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 10,
    },
    wait: {
      value: '6m 15s',
      trend: '-42s faster',
      target: 'Fast Kitchen Prep Target <8m',
      path: 'M 0 24 Q 40 34 80 18 T 130 26 T 170 12 T 200 18',
      area: 'M 0 24 Q 40 34 80 18 T 130 26 T 170 12 T 200 18 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 18,
    },
    rating: {
      value: '4.9 / 5.0',
      trend: '99.2% positive',
      reviews: 'Based on 860+ table QR reviews',
      path: 'M 0 30 Q 35 24 70 28 T 130 12 T 170 18 T 200 8',
      area: 'M 0 30 Q 35 24 70 28 T 130 12 T 170 18 T 200 8 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 8,
    },
  },
  '7d': {
    scans: {
      value: '1,732 Scans',
      trend: '+24.1%',
      rate: '96% Table Conversion Rate',
      path: 'M 0 38 Q 30 20 60 25 T 120 10 T 160 18 T 200 5',
      area: 'M 0 38 Q 30 20 60 25 T 120 10 T 160 18 T 200 5 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 5,
    },
    orders: {
      value: '612 Orders',
      trend: '+19.8%',
      detail: '2,180 Drinks Bottled & Served',
      path: 'M 0 35 Q 25 25 50 15 T 110 20 T 160 8 T 200 7',
      area: 'M 0 35 Q 25 25 50 15 T 110 20 T 160 8 T 200 7 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 7,
    },
    wait: {
      value: '5m 58s',
      trend: '-1m avg',
      target: 'Optimal Flow Achieved',
      path: 'M 0 20 Q 40 30 80 15 T 130 22 T 170 10 T 200 14',
      area: 'M 0 20 Q 40 30 80 15 T 130 22 T 170 10 T 200 14 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 14,
    },
    rating: {
      value: '4.95 / 5.0',
      trend: 'Top 1% store',
      reviews: 'Based on 4,320+ table QR reviews',
      path: 'M 0 28 Q 35 20 70 24 T 130 10 T 170 14 T 200 6',
      area: 'M 0 28 Q 35 20 70 24 T 130 10 T 170 14 T 200 6 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 6,
    },
  },
  '30d': {
    scans: {
      value: '7,420 Scans',
      trend: '+31.5%',
      rate: '95% Table Conversion Rate',
      path: 'M 0 32 Q 25 18 50 22 T 100 12 T 150 16 T 200 4',
      area: 'M 0 32 Q 25 18 50 22 T 100 12 T 150 16 T 200 4 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 4,
    },
    orders: {
      value: '2,840 Orders',
      trend: '+28.2%',
      detail: '9,450 Drinks Bottled & Served',
      path: 'M 0 30 Q 30 18 60 22 T 120 10 T 160 14 T 200 5',
      area: 'M 0 30 Q 30 18 60 22 T 120 10 T 160 14 T 200 5 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 5,
    },
    wait: {
      value: '6m 04s',
      trend: '-35s overall',
      target: 'Consistently <8m Target',
      path: 'M 0 26 Q 40 32 80 20 T 130 24 T 170 14 T 200 16',
      area: 'M 0 26 Q 40 32 80 20 T 130 24 T 170 14 T 200 16 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 16,
    },
    rating: {
      value: '4.92 / 5.0',
      trend: '18.4k reviews',
      reviews: 'Based on 18,400+ table QR reviews',
      path: 'M 0 26 Q 35 18 70 22 T 130 8 T 170 12 T 200 5',
      area: 'M 0 26 Q 35 18 70 22 T 130 8 T 170 12 T 200 5 L 200 45 L 0 45 Z',
      endX: 200,
      endY: 5,
    },
  },
};

export const AdminKpiCards: React.FC = () => {
  const [period, setPeriod] = useState<Period>('today');
  const data = PERIOD_DATA[period];

  const cards = [
    {
      id: 'scans',
      title: "TODAY'S QR SCANS",
      value: data.scans.value,
      trend: data.scans.trend,
      subtext: data.scans.rate,
      icon: QrCode,
      theme: {
        bg: 'bg-emerald-500/5',
        border: 'hover:border-emerald-400/50 hover:shadow-emerald-500/10',
        iconBg: 'bg-emerald-500/10 text-emerald-600 border-emerald-200/50',
        stroke: '#10B981',
        gradId: 'emerald-grad',
        trendBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
        subtext: 'text-emerald-700',
        accentGlow: 'from-emerald-500/20 via-transparent to-transparent',
      },
      chart: data.scans,
    },
    {
      id: 'orders',
      title: 'ORDERS TODAY',
      value: data.orders.value,
      trend: data.orders.trend,
      subtext: data.orders.detail,
      icon: ShoppingBag,
      theme: {
        bg: 'bg-sky-500/5',
        border: 'hover:border-sky-400/50 hover:shadow-sky-500/10',
        iconBg: 'bg-sky-500/10 text-sky-600 border-sky-200/50',
        stroke: '#0284C7',
        gradId: 'sky-grad',
        trendBg: 'bg-sky-50 text-sky-700 border-sky-200/60',
        subtext: 'text-sky-700',
        accentGlow: 'from-sky-500/20 via-transparent to-transparent',
      },
      chart: data.orders,
    },
    {
      id: 'wait',
      title: 'AVG WAIT TIME',
      value: data.wait.value,
      trend: data.wait.trend,
      subtext: data.wait.target,
      icon: Clock,
      hasZap: true,
      theme: {
        bg: 'bg-amber-500/5',
        border: 'hover:border-amber-400/50 hover:shadow-amber-500/10',
        iconBg: 'bg-amber-500/10 text-amber-600 border-amber-200/50',
        stroke: '#D97706',
        gradId: 'amber-grad',
        trendBg: 'bg-amber-50 text-amber-700 border-amber-200/60',
        subtext: 'text-amber-700',
        accentGlow: 'from-amber-500/20 via-transparent to-transparent',
      },
      chart: data.wait,
    },
    {
      id: 'rating',
      title: 'CUSTOMER RATING',
      value: data.rating.value,
      trend: data.rating.trend,
      subtext: data.rating.reviews,
      icon: Star,
      iconFill: true,
      theme: {
        bg: 'bg-purple-500/5',
        border: 'hover:border-purple-400/50 hover:shadow-purple-500/10',
        iconBg: 'bg-purple-500/10 text-purple-600 border-purple-200/50',
        stroke: '#9333EA',
        gradId: 'purple-grad',
        trendBg: 'bg-purple-50 text-purple-700 border-purple-200/60',
        subtext: 'text-purple-700',
        accentGlow: 'from-purple-500/20 via-transparent to-transparent',
      },
      chart: data.rating,
    },
  ];

  return (
    <div className="relative w-full mb-8 space-y-5">
      {/* Top Header & Range Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-[11px] font-mono font-bold px-3 py-1.5 rounded-full shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            LIVE TELEMETRY
          </div>
          <span className="text-xs font-medium text-slate-400 hidden md:inline-block">
            Juice Bar Operations • Active Kitchen Sync
          </span>
        </div>

        {/* Time Period Filter Pill Buttons */}
        <div className="inline-flex items-center p-1 bg-slate-100/80 backdrop-blur-md rounded-full border border-slate-200/60 self-start sm:self-auto shadow-inner">
          {(['today', '7d', '30d'] as Period[]).map((p) => {
            const labels: Record<Period, string> = { today: 'Today', '7d': '7 Days', '30d': '30 Days' };
            const isActive = period === p;
            return (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`relative px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePeriodBadge"
                    className="absolute inset-0 bg-white rounded-full border border-slate-200/80 shadow-xs"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{labels[p]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Definitions for Sparkline Area Gradients */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <linearGradient id="emerald-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="amber-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="purple-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0.0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Primary 4 Operational Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {cards.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`group bg-white rounded-[28px] p-5 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${card.theme.border}`}
            >
              {/* Soft background ambient gradient glow on hover */}
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${card.theme.accentGlow} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 pointer-events-none`}
              />

              <div>
                {/* Header row: Label + Trend Badge + Icon */}
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                      {card.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-0.5 ${card.theme.trendBg}`}
                    >
                      <TrendingUp className="w-3 h-3 shrink-0" />
                      {card.trend}
                    </span>

                    <div
                      className={`w-9 h-9 rounded-2xl border flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform duration-300 ${card.theme.iconBg}`}
                    >
                      <IconComponent
                        className={`w-4 h-4 ${card.iconFill ? 'fill-current' : ''}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Primary Metric Value */}
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={card.value}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight mb-1.5"
                  >
                    {card.value}
                  </motion.h3>
                </AnimatePresence>

                {/* Subtext description */}
                <div className={`text-xs font-semibold flex items-center gap-1 ${card.theme.subtext}`}>
                  {card.hasZap ? <Zap className="w-3.5 h-3.5 shrink-0" /> : null}
                  <span>{card.subtext}</span>
                </div>
              </div>

              {/* Sparkline Visual Chart */}
              <div className="mt-5 h-12 w-full relative">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 200 45"
                  preserveAspectRatio="none"
                >
                  {/* Filled Area Gradient */}
                  <motion.path
                    key={`area-${card.chart.area}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    d={card.chart.area}
                    fill={`url(#${card.theme.gradId})`}
                  />

                  {/* Stroke Line */}
                  <motion.path
                    key={`path-${card.chart.path}`}
                    initial={{ pathLength: 0.2, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    d={card.chart.path}
                    fill="none"
                    stroke={card.theme.stroke}
                    strokeWidth="2.75"
                    strokeLinecap="round"
                  />

                  {/* End Data Node with Pulse effect */}
                  <circle
                    cx={card.chart.endX}
                    cy={card.chart.endY}
                    r="6"
                    fill={card.theme.stroke}
                    className="animate-pulse opacity-40"
                  />
                  <circle
                    cx={card.chart.endX}
                    cy={card.chart.endY}
                    r="4"
                    fill="#FFFFFF"
                    stroke={card.theme.stroke}
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Secondary Operational Telemetry Cards Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 text-xs font-sans">
        {/* Pill 1: Pickup Ready */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider text-slate-400">
                Pickup Ready
              </span>
            </div>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="font-extrabold text-slate-900 text-sm block leading-tight">5 Orders</span>
              <span className="text-[11px] font-medium text-slate-400">Ready at Counter</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 shrink-0">
              KDS Active
            </span>
          </div>
        </motion.div>

        {/* Pill 2: Peak Hours */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-rose-300 hover:shadow-md transition-all flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Flame className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider text-slate-400">
                Peak Window
              </span>
            </div>
            <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200/60 shrink-0">
              High Load
            </span>
          </div>

          <div>
            <span className="font-extrabold text-slate-900 text-sm block leading-tight">11:00 AM - 1:00 PM</span>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mt-1.5">
              <div className="bg-rose-500 h-full w-[85%] rounded-full animate-pulse" />
            </div>
          </div>
        </motion.div>

        {/* Pill 3: VIP Members */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider text-slate-400">
                VIP Members
              </span>
            </div>
            <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200/60 shrink-0">
              +12 today
            </span>
          </div>

          <div>
            <span className="font-extrabold text-slate-900 text-sm block leading-tight">342 Active</span>
            <span className="text-[11px] font-medium text-slate-400">Subscribed VIP Members</span>
          </div>
        </motion.div>

        {/* Pill 4: Low Stock */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-amber-300 hover:shadow-md transition-all flex flex-col justify-between gap-2.5 group"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 border border-amber-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider text-slate-400">
                Low Stock
              </span>
            </div>
            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 shrink-0">
              Action Req.
            </span>
          </div>

          <div>
            <span className="font-extrabold text-slate-900 text-sm block leading-tight">2 Products Low</span>
            <span className="text-[11px] font-medium text-slate-400">Restock needed soon</span>
          </div>
        </motion.div>

        {/* Pill 5: Active QR Tables */}
        <motion.div
          whileHover={{ y: -3 }}
          className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-purple-300 hover:shadow-md transition-all flex flex-col justify-between gap-2.5 group sm:col-span-2 lg:col-span-1"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <QrCode className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider text-slate-400">
                QR Tables
              </span>
            </div>
            <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200/60 shrink-0">
              80% Cap
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-slate-900 text-sm block leading-tight">16 / 20 Occupied</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mt-1.5">
              <div className="bg-purple-600 h-full w-[80%] rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminKpiCards;
