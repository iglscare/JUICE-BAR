import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Zap, Droplet, Package, BookOpen } from 'lucide-react';
import { Monster3DCan } from './Monster3DCan';
import './HeroSection.css';

interface HeroSectionProps {
  onOpenCart?: () => void;
  onOpenLogin?: () => void;
  isStoreOpen?: boolean;
  onOpenMagazine?: () => void;
}

export const HeroSectionComponent: React.FC<HeroSectionProps> = ({
  onOpenCart,
  onOpenLogin,
  isStoreOpen = true,
  onOpenMagazine,
}) => {
  const customEase = [0.16, 1, 0.3, 1] as const;

  // Scroll animations for 3D can wrapper
  const { scrollY } = useScroll();
  const rawScale = useTransform(scrollY, [0, 600], [1, 0.9]);
  const rawOpacity = useTransform(scrollY, [0, 600, 1000], [1, 0.95, 0.6]);

  const scale = useSpring(rawScale, { stiffness: 100, damping: 20 });
  const opacity = useSpring(rawOpacity, { stiffness: 100, damping: 20 });

  return (
    <div className="hero-viewport-container">
      {/* Background Soft Glow */}
      <div className="hero-ambient-glow" />

      {/* Main Grid Layout */}
      <div className="hero-main-layout">
        {/* Left Column: Heading, Subtitle, Description & Buttons */}
        <motion.div
          className="hero-text-column"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: customEase }}
        >
          {/* Subtitle with Red/Green Store Status Dot */}
          <motion.div
            className="hero-subtitle-line"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: customEase }}
          >
            <span
              className={`hero-status-dot ${
                isStoreOpen ? 'hero-dot-open' : 'hero-dot-closed'
              }`}
            />
            <span className="hero-subtitle-text">
              <strong className={isStoreOpen ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
                {isStoreOpen ? 'Store Open' : 'Store Closed'}
              </strong>{' '}
              • Peak Fitness Energy 2026
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="hero-heading-main"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: customEase }}
          >
            One Can,
            <br />
            Zero Limits.
            <br />
            Worldwide.
          </motion.h1>

          {/* Description line */}
          <motion.p
            className="hero-gray-desc"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: customEase }}
          >
            Experience the next evolution of clean, performance energy. Zero sugar, all power.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="hero-buttons-group"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: customEase }}
          >
            {onOpenMagazine && (
              <button
                onClick={onOpenMagazine}
                className="hero-btn-dark flex items-center gap-2 shadow-lg hover:shadow-emerald-500/20 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>3D Magazine Menu</span>
              </button>
            )}
            <a href="#catalog" className={onOpenMagazine ? "hero-btn-outlined" : "hero-btn-dark"}>
              See Products
            </a>
            <a href="#pricing" className="hero-btn-outlined">
              How It Works
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive 3D Model Can & Feature Callouts */}
        <div className="hero-visual-column">
          {/* Callout 1: Peak Energy (Left of Can) */}
          <motion.div
            className="hero-callout callout-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: customEase }}
          >
            <div className="callout-icon-circle">
              <Zap className="w-5 h-5" />
            </div>
            <div className="callout-connecting-line" />
            <div className="callout-text-box">
              <span className="callout-title">Peak Energy</span>
              <span className="callout-subtext">Clean, long-lasting performance.</span>
            </div>
          </motion.div>

          {/* Interactive Three.js 3D Scanned Model Can */}
          <div className="hero-can-render-box">
            <motion.div
              className="w-full h-full pointer-events-auto"
              style={{ scale, opacity }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: customEase }}
            >
              <Monster3DCan />
            </motion.div>
          </div>

          {/* Callout 2: Electrolytes (Right of Can, top) */}
          <motion.div
            className="hero-callout callout-right-top"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: customEase }}
          >
            <div className="callout-icon-circle">
              <Droplet className="w-5 h-5" />
            </div>
            <div className="callout-connecting-line" />
            <div className="callout-text-box text-right">
              <span className="callout-title">Electrolytes</span>
              <span className="callout-subtext">Hydration that fuels you.</span>
            </div>
          </motion.div>

          {/* Callout 3: Zero Sugar (Right of Can, bottom) */}
          <motion.div
            className="hero-callout callout-right-bottom"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: customEase }}
          >
            <div className="callout-icon-circle">
              <Package className="w-5 h-5" />
            </div>
            <div className="callout-connecting-line" />
            <div className="callout-text-box text-right">
              <span className="callout-title">Zero Sugar</span>
              <span className="callout-subtext">All the flavor. None of the sugar.</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar: Tag Chips */}
      <div className="hero-footer-bar">
        <div className="hidden md:block" />
        <div className="hero-tag-chips-group">
          <span className="hero-chip">3D Interactive</span>
          <span className="hero-chip">Electrolytes</span>
          <span className="hero-chip">Zero Sugar</span>
        </div>
      </div>
    </div>
  );
};

export const HeroSection = React.memo(HeroSectionComponent);
export default HeroSection;
