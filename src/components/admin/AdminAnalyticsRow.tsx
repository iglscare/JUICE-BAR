import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowUpRight, CheckCircle2, Clock, Truck } from 'lucide-react';

export const AdminAnalyticsRow: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'month' | 'week' | 'year'>('month');

  // Dummy monthly dataset for chart rendering
  const revenuePoints = [15, 22, 18, 30, 42, 35, 48, 55, 45, 60, 52, 68, 75, 62, 70, 82, 78, 88, 95];
  const orderBars = [12, 18, 15, 24, 30, 28, 38, 42, 36, 48, 40, 52, 58, 48, 54, 64, 60, 70, 78];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
      {/* Widget 1: Sales Overview (5 Cols on LG) */}
      <div className="lg:col-span-5 bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Sales Overview
            </h3>
            <span className="text-[11px] text-slate-500 block font-mono">
              Total Revenue: <strong className="text-slate-900 font-bold">$48,250</strong>
            </span>
          </div>

          {/* Timeframe Selector Dropdown */}
          <div className="relative">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as any)}
              className="appearance-none bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 pr-8 text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none"
            >
              <option value="month">This Month</option>
              <option value="week">This Week</option>
              <option value="year">This Year</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Chart Legend */}
        <div className="flex items-center justify-end gap-4 text-xs font-medium text-slate-500 mb-2">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            Revenue
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-200" />
            Orders
          </span>
        </div>

        {/* Dual Chart SVG with perfectly aligned X-Axis */}
        <div className="w-full h-52 relative pt-2">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 400 170">
            {/* Background Grid Lines */}
            <line x1="0" y1="10" x2="400" y2="10" stroke="#F1F5F9" strokeDasharray="4 4" />
            <line x1="0" y1="45" x2="400" y2="45" stroke="#F1F5F9" strokeDasharray="4 4" />
            <line x1="0" y1="80" x2="400" y2="80" stroke="#F1F5F9" strokeDasharray="4 4" />
            <line x1="0" y1="115" x2="400" y2="115" stroke="#F1F5F9" strokeDasharray="4 4" />

            {/* Baseline Divider Line */}
            <line x1="0" y1="136" x2="400" y2="136" stroke="#F1F5F9" strokeWidth="1.5" />

            {/* Order Bars */}
            {orderBars.map((val, idx) => {
              const x = idx * 21 + 10;
              const h = val * 1.1;
              return (
                <rect
                  key={idx}
                  x={x - 4}
                  y={135 - h}
                  width="8"
                  height={h}
                  rx="3"
                  className="fill-slate-100 hover:fill-emerald-200 transition-colors"
                />
              );
            })}

            {/* Revenue Line Spline */}
            <path
              d="M 10 120 C 40 100, 60 110, 90 80 C 120 90, 150 60, 180 40 C 210 55, 240 30, 270 25 C 300 35, 330 15, 390 10"
              fill="none"
              stroke="#10B981"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Interactive Data Nodes */}
            <circle cx="90" cy="80" r="4.5" className="fill-white stroke-emerald-500 stroke-[3]" />
            <circle cx="180" cy="40" r="4.5" className="fill-white stroke-emerald-500 stroke-[3]" />
            <circle cx="270" cy="25" r="4.5" className="fill-white stroke-emerald-500 stroke-[3]" />
            <circle cx="390" cy="10" r="4.5" className="fill-white stroke-emerald-500 stroke-[3]" />

            {/* X-Axis Day Labels - Positioned directly inside SVG for 100% precision & zero overflow */}
            <text x="10" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">1</text>
            <text x="73" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">5</text>
            <text x="136" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">10</text>
            <text x="200" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">15</text>
            <text x="263" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">20</text>
            <text x="326" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">25</text>
            <text x="390" y="158" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="monospace">30</text>
          </svg>
        </div>
      </div>

      {/* Widget 2: Top Categories Donut Chart (3.5 Cols on LG) */}
      <div className="lg:col-span-3 bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-lg font-bold text-slate-900">
            Top Categories
          </h3>
          <button className="text-xs text-slate-500 hover:text-slate-900 font-semibold flex items-center gap-0.5">
            View All
          </button>
        </div>

        {/* SVG Donut Chart */}
        <div className="flex items-center justify-center my-2 relative">
          <svg className="w-40 h-40 transform -rotate-90 overflow-visible" viewBox="0 0 100 100">
            {/* Cold-Pressed Juices: 48% */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#10B981"
              strokeWidth="14"
              strokeDasharray="114 125"
            />
            {/* Wellness Shots: 22% */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="14"
              strokeDasharray="52 187"
              strokeDashoffset="-114"
            />
            {/* Smoothies: 18% */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="14"
              strokeDasharray="43 196"
              strokeDashoffset="-166"
            />
            {/* Elixirs: 8% */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="14"
              strokeDasharray="19 220"
              strokeDashoffset="-209"
            />
          </svg>
        </div>

        {/* Legend List */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Cold-Pressed Juices
            </span>
            <span className="font-bold text-slate-900">48%</span>
          </div>

          <div className="flex items-center justify-between text-slate-600">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Wellness Shots
            </span>
            <span className="font-bold text-slate-900">22%</span>
          </div>

          <div className="flex items-center justify-between text-slate-600">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              Smoothies
            </span>
            <span className="font-bold text-slate-900">18%</span>
          </div>

          <div className="flex items-center justify-between text-slate-600">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              Elixirs
            </span>
            <span className="font-bold text-slate-900">8%</span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono mt-3">
          <span>Total Products</span>
          <span className="font-bold text-slate-900 text-sm">62</span>
        </div>
      </div>

      {/* Widget 3: Recent Orders List (3.5 Cols on LG) */}
      <div className="lg:col-span-4 bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-lg font-bold text-slate-900">
            Recent Orders
          </h3>
          <button className="text-xs text-slate-500 hover:text-slate-900 font-semibold flex items-center gap-0.5">
            View All
          </button>
        </div>

        {/* Order Cards Stack */}
        <div className="space-y-3">
          {/* Order 1 */}
          <div className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100/80 flex items-center justify-between hover:bg-slate-100/80 transition-colors">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-900">#ORD-1452</span>
                <span className="text-[11px] text-slate-400">10:45 AM</span>
              </div>
              <span className="text-xs font-medium text-amber-600 block mt-0.5">Emma Johnson</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-xs font-bold text-amber-600 block">$73.00</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                <Clock className="w-3 h-3" /> Preparing
              </span>
            </div>
          </div>

          {/* Order 2 */}
          <div className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100/80 flex items-center justify-between hover:bg-slate-100/80 transition-colors">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-900">#ORD-1451</span>
                <span className="text-[11px] text-slate-400">10:33 AM</span>
              </div>
              <span className="text-xs font-medium text-slate-700 block mt-0.5">Michael Brown</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-xs font-bold text-slate-900 block">$449.00</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                <CheckCircle2 className="w-3 h-3" /> Completed
              </span>
            </div>
          </div>

          {/* Order 3 */}
          <div className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100/80 flex items-center justify-between hover:bg-slate-100/80 transition-colors">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-900">#ORD-1450</span>
                <span className="text-[11px] text-slate-400">10:15 AM</span>
              </div>
              <span className="text-xs font-medium text-slate-700 block mt-0.5">Sarah Wilson</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-xs font-bold text-slate-900 block">$129.00</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold">
                <Truck className="w-3 h-3" /> In Transit
              </span>
            </div>
          </div>

          {/* Order 4 */}
          <div className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100/80 flex items-center justify-between hover:bg-slate-100/80 transition-colors">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-900">#ORD-1449</span>
                <span className="text-[11px] text-slate-400">09:48 AM</span>
              </div>
              <span className="text-xs font-medium text-amber-600 block mt-0.5">David Lee</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-xs font-bold text-amber-600 block">$95.00</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                <Clock className="w-3 h-3" /> Preparing
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminAnalyticsRow;
