import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, DollarSign, ShoppingBag, Users, Calendar, Download } from 'lucide-react';

export const AdminAnalyticsView: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'30days' | '7days' | 'year'>('30days');

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-sans text-2xl font-extrabold text-[#051A24] tracking-tight">
              Business Intelligence & Revenue Analytics
            </h2>
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200/80 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              LIVE TELEMETRY
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Deep insights into juice sales velocity, average order value, and subscription retention.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="30days">Last 30 Days</option>
            <option value="7days">Last 7 Days</option>
            <option value="year">Year to Date</option>
          </select>

          <button
            onClick={() => alert('Generating financial summary report PDF...')}
            className="bg-[#051A24] hover:bg-black text-white font-bold text-xs px-4.5 py-2.5 rounded-full flex items-center gap-2 transition-all cursor-pointer shadow-md active:scale-98"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-2 group hover:border-emerald-200 transition-all"
        >
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            GROSS SALES
          </span>
          <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight">₹48,250.00</h3>
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% YoY
          </span>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-2 group hover:border-sky-200 transition-all"
        >
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            AVERAGE ORDER VALUE (AOV)
          </span>
          <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight">₹42.80</h3>
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +4.2% from last month
          </span>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-2 group hover:border-purple-200 transition-all"
        >
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            REPEAT CUSTOMER RATE
          </span>
          <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight">74.2%</h3>
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Highly Loyal Athletes
          </span>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-2 group hover:border-amber-200 transition-all"
        >
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            TOTAL BOTTLES BOTTLED
          </span>
          <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight">12,480</h3>
          <span className="text-xs font-bold text-sky-600 flex items-center gap-1">
            ⚡ 100% Hydraulic Cold-Pressed
          </span>
        </motion.div>
      </div>

      {/* Top Best Sellers Breakdown */}
      <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-5">
        <h3 className="font-sans text-xl font-extrabold text-[#051A24] tracking-tight">
          Top 5 Best-Selling Juices by Volume
        </h3>

        <div className="space-y-4">
          {[
            { name: 'Pineapple Sriracha Elixir', percentage: 85, count: '3,420 btls', revenue: '₹30,745.80', color: 'bg-emerald-500' },
            { name: 'Habanero Ginger Nitro', percentage: 70, count: '2,890 btls', revenue: '₹25,981.10', color: 'bg-sky-500' },
            { name: 'Dark Cherry Adaptogen', percentage: 62, count: '2,410 btls', revenue: '₹24,075.90', color: 'bg-purple-500' },
            { name: 'Max Cacao Protein Shake', percentage: 48, count: '1,950 btls', revenue: '₹19,480.50', color: 'bg-amber-500' },
            { name: 'Green Detox Smoothie', percentage: 38, count: '1,810 btls', revenue: '₹14,461.90', color: 'bg-emerald-400' },
          ].map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-extrabold text-slate-900">
                <span>{item.name}</span>
                <div className="flex items-center gap-4 font-mono">
                  <span className="text-slate-400 font-semibold">{item.count}</span>
                  <span className="text-emerald-600 font-bold">{item.revenue}</span>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default AdminAnalyticsView;
