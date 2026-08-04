import React, { useState } from 'react';
import { Sparkles, Droplets, ShieldCheck, Flame, Layers, ArrowRight, RefreshCw, CheckCircle } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface DesignStudioSectionProps {
  onOpenBooking?: () => void;
}

export const DesignStudioSectionComponent: React.FC<DesignStudioSectionProps> = ({ onOpenBooking }) => {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLDivElement>();
  const [activeTab, setActiveTab] = useState<'craft' | 'macros' | 'packaging'>('craft');

  const tabsContent = {
    craft: {
      title: 'Micro-Batch Cold Pressing',
      tagline: 'Hydraulic Cold-Press Technology',
      description:
        'Our state-of-the-art hydraulic cold press exerts 15,000 lbs of pressure to extract every drop of living nectar. Unlike centrifugal juicers, zero heat is generated, preserving 99.4% of natural enzymes, active vitamins, and phytonutrients.',
      metrics: [
        { label: 'Enzyme Retention', value: '99.4%' },
        { label: 'Heat Exposure', value: '0° C' },
        { label: 'Shelf Freshness', value: '7 Days' },
      ],
      image: '/cold_press_elixir.png',
    },
    macros: {
      title: 'Custom Macro Nutrition',
      tagline: 'Precision Formulated for Performance',
      description:
        'Engineered alongside sports nutritionists to deliver exact ratios of bio-available plant proteins, electrolyte minerals, and adaptogens like ashwagandha and tart cherry to optimize your athletic recovery.',
      metrics: [
        { label: 'Plant Protein', value: '28g - 35g' },
        { label: 'Refined Sugar', value: '0.0g' },
        { label: 'Organic Superfoods', value: '12+ Blends' },
      ],
      image: '/macro_nutrition_elixir.png',
    },
    packaging: {
      title: 'Pharmaceutical Glass Bottling',
      tagline: 'Zero Plastic. 100% Pure Taste.',
      description:
        'We bottle exclusively in reusable UV-shielded amber glass containers. Eliminates microplastic leaching, preserves raw flavor profile, and keeps sunlight from degrading fragile chlorophyll and vitamin C.',
      metrics: [
        { label: 'Plastic Free', value: '100%' },
        { label: 'UV Shielding', value: '98.5%' },
        { label: 'Carbon Reduction', value: '4.2x' },
      ],
      image: '/amber_glass_bottling.png',
    },
  };

  const activeData = tabsContent[activeTab];

  return (
    <section className="w-full py-20 px-6 bg-slate-50 border-y border-slate-200/80" id="design">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>DESIGN & CRAFTSMANSHIP</span>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-[#09090b] tracking-tight mb-4 leading-tight">
            The Art of <span className="italic font-normal">Cold-Pressed Engineering</span>
          </h2>
          <p className="text-sm md:text-base text-[#273C46] leading-relaxed">
            Every elixir is designed with mathematical precision — combining raw organic botany with pharmaceutical-grade cold pressing for peak cellular vitality.
          </p>
        </div>

        {/* 3 Main Pillars Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between hover:shadow-xl transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#09090b] mb-3">
                100% Raw Cold Press
              </h3>
              <p className="text-xs md:text-sm text-[#273C46] leading-relaxed mb-6">
                Extracted under 15,000 lbs of hydraulic pressure without heat, preserving live active enzymes and raw antioxidants.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-700">
              <span>0% Heat Damage</span>
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between hover:shadow-xl transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#09090b] mb-3">
                Targeted Macro Ratios
              </h3>
              <p className="text-xs md:text-sm text-[#273C46] leading-relaxed mb-6">
                Formulated to deliver clean performance energy, rapid muscle recovery, and anti-inflammatory cellular repair.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
              <span>Zero Refined Sugars</span>
              <CheckCircle className="w-4 h-4 text-amber-600" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between hover:shadow-xl transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#09090b] mb-3">
                UV Glass Protection
              </h3>
              <p className="text-xs md:text-sm text-[#273C46] leading-relaxed mb-6">
                Packaged in non-reactive UV amber glass bottles to block light degradation and eliminate plastic chemical leaching.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-sky-700">
              <span>100% Microplastic-Free</span>
              <CheckCircle className="w-4 h-4 text-sky-600" />
            </div>
          </div>
        </div>

        {/* Interactive Studio Craft Showcase Box (Black Plate) */}
        <div className="bg-black rounded-[36px] md:rounded-[44px] text-white p-8 md:p-12 shadow-2xl overflow-hidden relative border border-zinc-800">
          {/* Tab Selector Pill Buttons */}
          <div className="flex items-center gap-2 md:gap-3 flex-wrap mb-8 border-b border-white/10 pb-6">
            <button
              onClick={() => setActiveTab('craft')}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'craft'
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              Cold Pressing
            </button>
            <button
              onClick={() => setActiveTab('macros')}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'macros'
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              Macro Precision
            </button>
            <button
              onClick={() => setActiveTab('packaging')}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'packaging'
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              Glass Bottling
            </button>
          </div>

          {/* Active Tab Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                {activeData.tagline}
              </span>
              <h3 className="font-serif text-2xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
                {activeData.title}
              </h3>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
                {activeData.description}
              </p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {activeData.metrics.map((m, i) => (
                  <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <span className="text-xs text-slate-400 block mb-1 font-medium">{m.label}</span>
                    <span className="text-lg md:text-xl font-bold text-white">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* CTA Action */}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 bg-white text-black font-semibold text-xs md:text-sm px-6 py-3 rounded-full hover:bg-slate-200 transition-all cursor-pointer shadow-lg"
                >
                  <span>Book Custom Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 h-[280px] md:h-[340px]">
                <img
                  src={activeData.image}
                  alt={activeData.title}
                  onError={(e) => {
                    e.currentTarget.src = '/cold_press_elixir.png';
                  }}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs text-white/90 font-medium flex items-center justify-between">
                  <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full">
                    Studio Lab Certified
                  </span>
                  <span className="flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Batch #2026-N1
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DesignStudioSection = React.memo(DesignStudioSectionComponent);
export default DesignStudioSection;
