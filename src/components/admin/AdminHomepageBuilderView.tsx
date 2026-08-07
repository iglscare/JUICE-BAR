import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HomepageConfig, Testimonial } from '../../types';
import {
  Sparkles,
  Eye,
  EyeOff,
  Save,
  Check,
  Globe,
  GripVertical,
  Plus,
  Trash2,
  Tv,
  Film,
  MessageSquare,
  Layout,
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface AdminHomepageBuilderViewProps {
  config: HomepageConfig;
  onUpdateConfig: (updated: HomepageConfig) => void;
  onReturnToStore: () => void;
}

export const AdminHomepageBuilderView: React.FC<AdminHomepageBuilderViewProps> = ({
  config,
  onUpdateConfig,
  onReturnToStore,
}) => {
  const [localConfig, setLocalConfig] = useState<HomepageConfig>(config);
  const [activeTab, setActiveTab] = useState<'hero' | 'sections' | 'testimonials'>('hero');
  const [publishToast, setPublishToast] = useState<string | null>(null);

  const handleSaveAndPublish = () => {
    const updated = {
      ...localConfig,
      isPublished: true,
      lastUpdated: new Date().toLocaleString(),
    };
    setLocalConfig(updated);
    onUpdateConfig(updated);

    setPublishToast('🚀 Live Store Homepage successfully published!');
    setTimeout(() => setPublishToast(null), 4000);
  };

  const handleToggleSectionVisibility = (sectionKey: string) => {
    setLocalConfig((prev) => ({
      ...prev,
      sectionVisibility: {
        ...prev.sectionVisibility,
        [sectionKey]: !prev.sectionVisibility[sectionKey],
      },
    }));
  };

  const handleAddTestimonial = () => {
    const newT: Testimonial = {
      id: `t-${Date.now()}`,
      quote: 'The adaptogen juices changed my morning training routine completely.',
      author: 'Jordan Sterling',
      role: 'Head Strength Coach',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    };

    setLocalConfig((prev) => ({
      ...prev,
      testimonials: [...prev.testimonials, newT],
    }));
  };

  const handleDeleteTestimonial = (id: string) => {
    setLocalConfig((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Visual Homepage Builder & Page Editor
            </h2>
            <span className="bg-purple-100 text-purple-900 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-600" /> LIVE DRAFT
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Customize hero headline, video background, CTA buttons, testimonials, and section visibility.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={onReturnToStore}
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4 text-slate-600" />
            <span>Live Preview</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAndPublish}
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>Publish to Live Site</span>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {publishToast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-lg font-bold text-xs flex items-center justify-between"
          >
            <span>{publishToast}</span>
            <button onClick={() => setPublishToast(null)} className="text-white hover:opacity-80">
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs Toolbar */}
      <div className="bg-white rounded-[24px] p-3 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex items-center gap-2">
        <button
          onClick={() => setActiveTab('hero')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'hero'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Tv className="w-3.5 h-3.5" />
          <span>Hero Section Media</span>
        </button>

        <button
          onClick={() => setActiveTab('sections')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'sections'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Section Visibility & Order</span>
        </button>

        <button
          onClick={() => setActiveTab('testimonials')}
          className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'testimonials'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Testimonials Editor</span>
        </button>
      </div>

      {/* TAB 1: HERO SECTION BUILDER */}
      {activeTab === 'hero' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
            <h3 className="font-serif text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              Hero Copy & Media Controls
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Main Hero Headline
              </label>
              <input
                type="text"
                value={localConfig.heroHeadline}
                onChange={(e) =>
                  setLocalConfig({ ...localConfig, heroHeadline: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 font-serif font-bold focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hero Subtitle Paragraph
              </label>
              <textarea
                rows={3}
                value={localConfig.heroSubtitle}
                onChange={(e) =>
                  setLocalConfig({ ...localConfig, heroSubtitle: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={localConfig.heroCtaText}
                  onChange={(e) =>
                    setLocalConfig({ ...localConfig, heroCtaText: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  CTA Target Link (#)
                </label>
                <input
                  type="text"
                  value={localConfig.heroCtaLink}
                  onChange={(e) =>
                    setLocalConfig({ ...localConfig, heroCtaLink: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Hero Video / Asset URL
              </label>
              <input
                type="text"
                value={localConfig.heroMediaUrl}
                onChange={(e) =>
                  setLocalConfig({ ...localConfig, heroMediaUrl: e.target.value })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Real-time Hero Mock Preview Card */}
          <div className="lg:col-span-5 bg-[#051A24] rounded-[28px] p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[350px]">
            <div className="relative z-10 space-y-4">
              <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                LIVE HERO PREVIEW
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                {localConfig.heroHeadline || 'HERO HEADLINE'}
              </h1>
              <p className="text-xs text-slate-300 leading-relaxed">
                {localConfig.heroSubtitle}
              </p>
              <div className="pt-2">
                <span className="inline-block bg-white text-black text-xs font-bold px-5 py-2.5 rounded-full shadow-md">
                  {localConfig.heroCtaText} →
                </span>
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>San Francisco Studio</span>
              <span>100% Organic</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SECTION VISIBILITY & ORDER */}
      {activeTab === 'sections' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
          <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
            Homepage Section Ordering & Visibility Toggles
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Enable or disable sections on the public site instantly.
          </p>

          <div className="space-y-3 max-w-2xl">
            {[
              { id: 'hero', title: '1. Hero Section & Video Banner' },
              { id: 'marquee', title: '2. Infinite Product Showcase Marquee' },
              { id: 'catalog', title: '3. Juices & Elixirs Catalog Grid' },
              { id: 'design_studio', title: '4. Design & Craftsmanship Showcase' },
              { id: 'pricing', title: '5. Subscription & Box Pricing Grid' },
              { id: 'testimonials', title: '6. Customer Testimonials Carousel' },
              { id: 'projects', title: '7. Studio Projects Showcase' },
              { id: 'partners', title: '8. Athletic Partners & Gyms' },
            ].map((section) => {
              const isVisible = localConfig.sectionVisibility[section.id] !== false;

              return (
                <div
                  key={section.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:bg-slate-100/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <GripVertical className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-slate-900">{section.title}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleSectionVisibility(section.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isVisible
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{isVisible ? 'Visible' : 'Hidden'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: TESTIMONIALS EDITOR */}
      {activeTab === 'testimonials' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Customer & Athlete Testimonials
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Manage quotes displayed on the public carousel.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddTestimonial}
              className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Testimonial</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {localConfig.testimonials.map((t) => (
              <div
                key={t.id}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={t.avatar}
                        alt={t.author}
                        className="w-8 h-8 rounded-full object-cover border border-emerald-500"
                      />
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{t.author}</h4>
                        <span className="text-[10px] text-slate-500">{t.role}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-700 italic leading-relaxed mb-3">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 text-[10px] text-amber-500 font-bold">
                  {'★'.repeat(t.rating)} (5.0 Verified Review)
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminHomepageBuilderView;
