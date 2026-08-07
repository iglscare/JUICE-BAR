import React, { useRef, useState, useEffect } from 'react';
import { Leaf, ShieldCheck, Crown, CupSoda, Droplet, Soup, ChefHat } from 'lucide-react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface TabConfig {
  top?: 'tab' | 'hole' | 'none';
  right?: 'tab' | 'hole' | 'none';
  bottom?: 'tab' | 'hole' | 'none';
  left?: 'tab' | 'hole' | 'none';
}

function generatePuzzlePath(
  width: number,
  height: number,
  tabs: TabConfig,
  radius = 28,
  tabDepth = 18,
  tabWidth = 36
): string {
  const r = Math.min(radius, width / 4, height / 4);
  const ts = tabDepth;
  const tw = tabWidth;

  // TOP EDGE
  let topPath = `L ${width - r},0`;
  if (tabs.top && tabs.top !== 'none') {
    const mx = width / 2;
    const dir = tabs.top === 'tab' ? -1 : 1;
    const ty = dir * ts;
    topPath =
      `L ${mx - tw / 2 - 6},0 ` +
      `C ${mx - tw / 2},0 ${mx - tw / 2 + 2},${ty * 0.45} ${mx - tw / 4},${ty * 0.75} ` +
      `C ${mx - 10},${ty * 1.15} ${mx - 12},${ty * 1.25} ${mx},${ty * 1.25} ` +
      `C ${mx + 12},${ty * 1.25} ${mx + 10},${ty * 1.15} ${mx + tw / 4},${ty * 0.75} ` +
      `C ${mx + tw / 2 - 2},${ty * 0.45} ${mx + tw / 2},0 ${mx + tw / 2 + 6},0 ` +
      `L ${width - r},0`;
  }

  // RIGHT EDGE
  let rightPath = `L ${width},${height - r}`;
  if (tabs.right && tabs.right !== 'none') {
    const my = height / 2;
    const dir = tabs.right === 'tab' ? 1 : -1;
    const tx = dir * ts;
    rightPath =
      `L ${width},${my - tw / 2 - 6} ` +
      `C ${width},${my - tw / 2} ${width + tx * 0.45},${my - tw / 2 + 2} ${width + tx * 0.75},${my - tw / 4} ` +
      `C ${width + tx * 1.15},${my - 10} ${width + tx * 1.25},${my - 12} ${width + tx * 1.25},${my} ` +
      `C ${width + tx * 1.25},${my + 12} ${width + tx * 1.15},${my + 10} ${width + tx * 0.75},${my + tw / 4} ` +
      `C ${width + tx * 0.45},${my + tw / 2 - 2} ${width},${my + tw / 2} ${width},${my + tw / 2 + 6} ` +
      `L ${width},${height - r}`;
  }

  // BOTTOM EDGE
  let bottomPath = `L ${r},${height}`;
  if (tabs.bottom && tabs.bottom !== 'none') {
    const mx = width / 2;
    const dir = tabs.bottom === 'tab' ? 1 : -1;
    const ty = dir * ts;
    bottomPath =
      `L ${mx + tw / 2 + 6},${height} ` +
      `C ${mx + tw / 2},${height} ${mx + tw / 2 - 2},${height + ty * 0.45} ${mx + tw / 4},${height + ty * 0.75} ` +
      `C ${mx + 10},${height + ty * 1.15} ${mx + 12},${height + ty * 1.25} ${mx},${height + ty * 1.25} ` +
      `C ${mx - 12},${height + ty * 1.25} ${mx - 10},${height + ty * 1.15} ${mx - tw / 4},${height + ty * 0.75} ` +
      `C ${mx - tw / 2 + 2},${height + ty * 0.45} ${mx - tw / 2},${height} ${mx - tw / 2 - 6},${height} ` +
      `L ${r},${height}`;
  }

  // LEFT EDGE
  let leftPath = `L 0,${r}`;
  if (tabs.left && tabs.left !== 'none') {
    const my = height / 2;
    const dir = tabs.left === 'tab' ? -1 : 1;
    const tx = dir * ts;
    leftPath =
      `L 0,${my + tw / 2 + 6} ` +
      `C 0,${my + tw / 2} ${tx * 0.45},${my + tw / 2 - 2} ${tx * 0.75},${my + tw / 4} ` +
      `C ${tx * 1.15},${my + 10} ${tx * 1.25},${my + 12} ${tx * 1.25},${my} ` +
      `C ${tx * 1.25},${my - 12} ${tx * 1.15},${my - 10} ${tx * 0.75},${my - tw / 4} ` +
      `C ${tx * 0.45},${my - tw / 2 + 2} 0,${my - tw / 2} 0,${my - tw / 2 - 6} ` +
      `L 0,${r}`;
  }

  return (
    `M 0,${r} ` +
    `A ${r},${r} 0 0,1 ${r},0 ` +
    topPath +
    ` ` +
    `A ${r},${r} 0 0,1 ${width},${r} ` +
    rightPath +
    ` ` +
    `A ${r},${r} 0 0,1 ${width - r},${height} ` +
    bottomPath +
    ` ` +
    `A ${r},${r} 0 0,1 0,${height - r} ` +
    leftPath +
    ` ` +
    `Z`
  );
}

interface PuzzleCardProps {
  tabs: TabConfig;
  bgColor?: string;
  imageUrl?: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  height?: number;
}

const PuzzleCard: React.FC<PuzzleCardProps> = ({
  tabs,
  bgColor = '#ffffff',
  imageUrl,
  className = '',
  children,
  onClick,
  height = 270,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>(280);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect && entry.contentRect.width > 0) {
          setWidth(Math.round(entry.contentRect.width));
        }
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const pathD = generatePuzzlePath(width, height, tabs);
  const clipId = React.useId().replace(/:/g, '');

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      style={{ height: `${height}px` }}
      className={`relative group transition-all duration-300 hover:z-30 hover:scale-[1.015] cursor-pointer ${className}`}
    >
      {/* Background SVG shape & subtle drop shadow */}
      <svg
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none drop-shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
        viewBox={`0 0 ${width} ${height}`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={pathD} />
          </clipPath>
        </defs>

        {imageUrl ? (
          <image
            href={imageUrl}
            width={width}
            height={height}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
        ) : (
          <path
            d={pathD}
            fill={bgColor}
            stroke="rgba(0,0,0,0.03)"
            strokeWidth="1"
          />
        )}
      </svg>

      {/* Content Layer with ample padding so text stays safely within card body */}
      <div className="relative z-10 p-7 md:p-8 h-full flex flex-col justify-between overflow-hidden">
        {children}
      </div>
    </div>
  );
};

interface PuzzlePricingGridProps {
  onOpenBooking?: () => void;
}

export const PuzzlePricingGrid: React.FC<PuzzlePricingGridProps> = ({ onOpenBooking }) => {
  const { ref: sectionRef, isInView } = useInViewAnimation<HTMLDivElement>();

  return (
    <section className="w-full py-16 px-4 md:px-8 bg-white overflow-hidden" id="pricing">
      <div
        ref={sectionRef}
        className={`max-w-[1360px] mx-auto transition-all duration-700 ${
          isInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        {/* Desktop 4-Column Interlocking Matrix */}
        <div className="hidden lg:grid grid-cols-12 gap-1 relative select-none">
          {/* COLUMN 1 (Width: 2.2 cols - Left Image) */}
          <div className="col-span-2 relative">
            <PuzzleCard
              tabs={{ top: 'none', right: 'tab', bottom: 'none', left: 'none' }}
              imageUrl="https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80"
              height={544}
            />
          </div>

          {/* COLUMN 2 (Width: 3.3 cols - Fresh Start & Monthly Membership) */}
          <div className="col-span-3 flex flex-col gap-1">
            {/* Fresh Start (Row 1: h-270) */}
            <PuzzleCard
              tabs={{ top: 'none', right: 'tab', bottom: 'tab', left: 'hole' }}
              bgColor="#F2F8F3"
              height={270}
              onClick={onOpenBooking}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#E2F1E5] text-[#2D7A3E] flex items-center justify-center mb-3 shadow-sm">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#1C3A27] mb-1">Fresh Start</h3>
                <p className="text-xs text-[#4B6B56] leading-relaxed">
                  3 cold-pressed juices delivered weekly to kickstart your healthy lifestyle.
                </p>
              </div>

              <div className="pt-2">
                <span className="text-2xl font-bold text-[#2D7A3E]">₹79</span>
                <span className="text-[10px] font-bold text-[#4B6B56] uppercase tracking-wider ml-1">
                  WEEKLY
                </span>
              </div>
            </PuzzleCard>

            {/* Monthly Membership (Row 2: h-270) */}
            <PuzzleCard
              tabs={{ top: 'hole', right: 'tab', bottom: 'none', left: 'hole' }}
              bgColor="#000000"
              height={270}
              onClick={onOpenBooking}
              className="text-white"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-zinc-900 text-[#FFC107] flex items-center justify-center mb-3 shadow-sm">
                  <Crown className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">Monthly Membership</h3>
                <p className="text-xs text-[#B0C4DE] leading-relaxed">
                  A dedicated daily cold-pressed elixir service. Work directly with Viktor on custom nutrition.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-white">₹5,000</span>
                  <span className="text-[10px] font-bold text-[#B0C4DE] uppercase tracking-wider block">
                    MONTHLY
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenBooking?.();
                  }}
                  className="bg-white text-black px-4 py-2 rounded-full flex items-center gap-2 shadow-md hover:bg-slate-100 transition-all text-xs font-semibold cursor-pointer"
                >
                  <span className="font-serif font-bold text-sm leading-none text-black">V</span>
                  <span>Start a chat</span>
                </button>
              </div>
            </PuzzleCard>
          </div>

          {/* COLUMN 3 (Width: 3.3 cols - Orange Juice Glass Image & Combo Plan) */}
          <div className="col-span-3 flex flex-col gap-1">
            {/* Orange Juice Glass Image (Row 1: h-270) */}
            <PuzzleCard
              tabs={{ top: 'none', right: 'tab', bottom: 'tab', left: 'hole' }}
              imageUrl="https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80"
              height={270}
            />

            {/* Combo Plan (Row 2: h-270) */}
            <PuzzleCard
              tabs={{ top: 'hole', right: 'tab', bottom: 'none', left: 'hole' }}
              bgColor="#FFFFFF"
              height={270}
              onClick={onOpenBooking}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mb-3 shadow-sm">
                  <CupSoda className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0D212C] mb-1">Combo Plan</h3>
                <p className="text-xs text-[#37474F] leading-relaxed">
                  Juices + Smoothies + Wellness shots. The perfect balance for your body.
                </p>
              </div>

              <div className="pt-2">
                <span className="text-2xl font-bold text-[#2E7D32]">₹149</span>
                <span className="text-[10px] font-bold text-[#37474F] uppercase tracking-wider ml-1">
                  WEEKLY
                </span>
              </div>
            </PuzzleCard>
          </div>

          {/* COLUMN 4 (Width: 3.4 cols - Immunity Booster & Custom Cleanse) */}
          <div className="col-span-4 grid grid-cols-12 gap-1">
            <div className="col-span-7 flex flex-col gap-1">
              {/* Immunity Booster (Row 1: h-270) */}
              <PuzzleCard
                tabs={{ top: 'none', right: 'tab', bottom: 'tab', left: 'hole' }}
                bgColor="#FFF8EE"
                height={270}
                onClick={onOpenBooking}
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#FFEEDD] text-[#E65100] flex items-center justify-center mb-3 shadow-sm">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#3E2723] mb-1">Immunity Booster</h3>
                  <p className="text-xs text-[#6D4C41] leading-relaxed">
                    Wellness shots & immunity juices to keep you strong every single day.
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-2xl font-bold text-[#E65100]">₹49</span>
                  <span className="text-[10px] font-bold text-[#6D4C41] uppercase tracking-wider ml-1">
                    WEEKLY
                  </span>
                </div>
              </PuzzleCard>

              {/* Custom Cleanse (Row 2: h-270) */}
              <PuzzleCard
                tabs={{ top: 'hole', right: 'tab', bottom: 'none', left: 'hole' }}
                bgColor="#FAF7FC"
                height={270}
                onClick={onOpenBooking}
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#F3E5F5] text-[#7B1FA2] flex items-center justify-center mb-3 shadow-sm">
                    <Droplet className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A237E] mb-1">Custom Cleanse</h3>
                  <p className="text-xs text-[#455A64] leading-relaxed">
                    Fixed detox scope, fixed timeline. Same raw team, same organic standards.
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-2xl font-bold text-[#7B1FA2]">₹5,000</span>
                  <span className="text-[10px] font-bold text-[#455A64] uppercase tracking-wider ml-1">
                    MINIMUM
                  </span>
                </div>
              </PuzzleCard>
            </div>

            {/* Salad Bowl Right Image (Column 5, Height: 544px) */}
            <div className="col-span-5 relative">
              <PuzzleCard
                tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'hole' }}
                imageUrl="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
                height={544}
              />
            </div>
          </div>

          {/* BOTTOM ROW (Row 3: Superfood Bowls, Sliced Oranges Image, Chef Specials - Height: 210px) */}
          <div className="col-span-12 grid grid-cols-12 gap-1 mt-1">
            {/* Superfood Bowls (5 cols) */}
            <div className="col-span-5">
              <PuzzleCard
                tabs={{ top: 'none', right: 'tab', bottom: 'none', left: 'none' }}
                bgColor="#FFF5F7"
                height={210}
                onClick={onOpenBooking}
              >
                <div className="flex items-center justify-between gap-4 h-full">
                  <div className="flex-1">
                    <div className="w-10 h-10 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center mb-2 shadow-sm">
                      <Soup className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#880E4F] mb-1">Superfood Bowls</h3>
                    <p className="text-xs text-[#AD1457] leading-relaxed">
                      Nutrient-packed bowls made with superfoods for clean energy.
                    </p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=400&q=80"
                    alt="Superfood Bowl"
                    className="w-28 h-28 rounded-2xl object-cover shadow-sm shrink-0"
                  />
                </div>
              </PuzzleCard>
            </div>

            {/* Sliced Oranges Image (3 cols) */}
            <div className="col-span-3">
              <PuzzleCard
                tabs={{ top: 'none', right: 'tab', bottom: 'none', left: 'hole' }}
                imageUrl="https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80"
                height={210}
              />
            </div>

            {/* Chef Specials (4 cols) */}
            <div className="col-span-4">
              <PuzzleCard
                tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'hole' }}
                bgColor="#FAF6F0"
                height={210}
                onClick={onOpenBooking}
              >
                <div className="flex items-center justify-between gap-4 h-full">
                  <div className="flex-1">
                    <div className="w-10 h-10 rounded-full bg-[#FFF3E0] text-[#EF6C00] flex items-center justify-center mb-2 shadow-sm">
                      <ChefHat className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#E65100] mb-1">Chef Specials</h3>
                    <p className="text-xs text-[#F57C00] leading-relaxed">
                      Rotating seasonal creations crafted by our in-house chef.
                    </p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80"
                    alt="Panini Special"
                    className="w-28 h-28 rounded-2xl object-cover shadow-sm shrink-0"
                  />
                </div>
              </PuzzleCard>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Interlocking Stack */}
        <div className="lg:hidden flex flex-col gap-4">
          {/* Monthly Membership Dark Featured Card (Black Plate) */}
          <PuzzleCard
            tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'none' }}
            bgColor="#000000"
            height={280}
            onClick={onOpenBooking}
            className="text-white"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-zinc-900 text-[#FFC107] flex items-center justify-center mb-3 shadow-sm">
                <Crown className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">Monthly Membership</h3>
              <p className="text-sm text-[#B0C4DE] leading-relaxed mb-4">
                A dedicated daily cold-pressed elixir service. Work directly with Viktor on custom nutrition.
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <div>
                <span className="text-2xl font-bold text-white">₹5,000</span>
                <span className="text-xs font-bold text-[#B0C4DE] uppercase tracking-wider block">
                  MONTHLY
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBooking?.();
                }}
                className="bg-white text-black px-4 py-2 rounded-full flex items-center gap-2 shadow-md text-xs font-semibold cursor-pointer"
              >
                <span className="font-serif font-bold text-sm leading-none text-black">V</span>
                <span>Start a chat</span>
              </button>
            </div>
          </PuzzleCard>

          {/* Grid for 2 cols on mobile/tablet */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Fresh Start */}
            <PuzzleCard
              tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'none' }}
              bgColor="#F2F8F3"
              height={230}
              onClick={onOpenBooking}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#E2F1E5] text-[#2D7A3E] flex items-center justify-center mb-3">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#1C3A27] mb-1">Fresh Start</h3>
                <p className="text-xs text-[#4B6B56]">3 cold-pressed juices delivered weekly.</p>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-[#2D7A3E]">₹79</span>
                <span className="text-[10px] font-bold text-[#4B6B56] uppercase ml-1">WEEKLY</span>
              </div>
            </PuzzleCard>

            {/* Immunity Booster */}
            <PuzzleCard
              tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'none' }}
              bgColor="#FFF8EE"
              height={230}
              onClick={onOpenBooking}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#FFEEDD] text-[#E65100] flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#3E2723] mb-1">Immunity Booster</h3>
                <p className="text-xs text-[#6D4C41]">Wellness shots & immunity juices daily.</p>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-[#E65100]">₹49</span>
                <span className="text-[10px] font-bold text-[#6D4C41] uppercase ml-1">WEEKLY</span>
              </div>
            </PuzzleCard>

            {/* Combo Plan */}
            <PuzzleCard
              tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'none' }}
              bgColor="#FFFFFF"
              height={230}
              onClick={onOpenBooking}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mb-3">
                  <CupSoda className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#0D212C] mb-1">Combo Plan</h3>
                <p className="text-xs text-[#37474F]">Juices + Smoothies + Wellness shots.</p>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-[#2E7D32]">₹149</span>
                <span className="text-[10px] font-bold text-[#37474F] uppercase ml-1">WEEKLY</span>
              </div>
            </PuzzleCard>

            {/* Custom Cleanse */}
            <PuzzleCard
              tabs={{ top: 'none', right: 'none', bottom: 'none', left: 'none' }}
              bgColor="#FAF7FC"
              height={230}
              onClick={onOpenBooking}
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#F3E5F5] text-[#7B1FA2] flex items-center justify-center mb-3">
                  <Droplet className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#1A237E] mb-1">Custom Cleanse</h3>
                <p className="text-xs text-[#455A64]">Fixed detox scope, fixed timeline.</p>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold text-[#7B1FA2]">₹5,000</span>
                <span className="text-[10px] font-bold text-[#455A64] uppercase ml-1">MINIMUM</span>
              </div>
            </PuzzleCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PuzzlePricingGrid;
