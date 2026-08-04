import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, ShieldCheck, Instagram, Linkedin, Twitter, Youtube, Send } from 'lucide-react';
import { FitnessLogo } from './FitnessLogo';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface FooterProps {
  onOpenBooking?: () => void;
}

export const FooterComponent: React.FC<FooterProps> = () => {
  const { ref, isInView } = useInViewAnimation<HTMLElement>();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer
      ref={ref}
      className={`w-full bg-white text-[#051A24] pt-16 pb-12 border-t border-slate-200/80 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Main Multi-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-slate-100">
          {/* Column 1: Brand & India Details (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="inline-block py-1">
              <FitnessLogo showText={true} />
            </a>

            <p className="text-sm text-[#273C46] leading-relaxed max-w-sm">
              India's premier artisanal cold-pressed juice & performance nutrition bar. Micro-batched daily with 100% organic local botanicals and superfoods.
            </p>

            {/* India Badge */}
            <div className="inline-flex items-center gap-2.5 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-full text-xs font-semibold text-emerald-800">
              <span className="text-base">🇮🇳</span>
              <span>Formulated & Bottled in India</span>
            </div>

            {/* Contact Specs */}
            <div className="space-y-2.5 pt-2 text-xs text-[#273C46]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Flagship Lab: Bandra West, Mumbai, Maharashtra 400050</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>+91 1800-2026-JUICE (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>hello@fitnessjuicebar.in</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#051A24] font-medium">
              <li>
                <a href="#" className="hover:text-emerald-600 transition-colors">Home</a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-emerald-600 transition-colors">Juices & Elixirs</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-emerald-600 transition-colors">Subscriptions</a>
              </li>
              <li>
                <a href="#design" className="hover:text-emerald-600 transition-colors">Craftsmanship</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-emerald-600 transition-colors">Customer Reviews</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Indian Retail Flagships (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
              Indian Flagships
            </h4>
            <ul className="space-y-2.5 text-xs text-[#051A24]">
              <li className="flex items-center justify-between bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
                <span className="font-semibold text-[#051A24]">Mumbai</span>
                <span className="text-slate-500">Bandra & Lower Parel</span>
              </li>
              <li className="flex items-center justify-between bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
                <span className="font-semibold text-[#051A24]">Bengaluru</span>
                <span className="text-slate-500">Indiranagar & UB City</span>
              </li>
              <li className="flex items-center justify-between bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
                <span className="font-semibold text-[#051A24]">Delhi NCR</span>
                <span className="text-slate-500">Cyber Hub Gurgaon</span>
              </li>
              <li className="flex items-center justify-between bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
                <span className="font-semibold text-[#051A24]">Hyderabad</span>
                <span className="text-slate-500">Jubilee Hills</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Socials (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
              Stay Informed
            </h4>
            <p className="text-xs text-[#273C46] leading-relaxed">
              Subscribe for 15% off your first cold-pressed subscription order & exclusive juice cleanse guides.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-600 rounded-full py-2.5 pl-4 pr-12 text-xs text-[#051A24] placeholder-slate-400 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Submit newsletter"
                  className="absolute right-1 top-1 bottom-1 w-9 bg-[#051A24] hover:bg-emerald-600 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold animate-fade-in-up">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully! Check your inbox.
                </div>
              )}
            </form>

            {/* Social Icons */}
            <div className="pt-1">
              <span className="text-[11px] text-slate-400 block mb-2 font-mono font-bold uppercase">
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2.5 rounded-full bg-slate-100 border border-slate-200 text-[#051A24] hover:bg-slate-200 hover:text-emerald-600 transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-full bg-slate-100 border border-slate-200 text-[#051A24] hover:bg-slate-200 hover:text-emerald-600 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="p-2.5 rounded-full bg-slate-100 border border-slate-200 text-[#051A24] hover:bg-slate-200 hover:text-emerald-600 transition-all"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="p-2.5 rounded-full bg-slate-100 border border-slate-200 text-[#051A24] hover:bg-slate-200 hover:text-emerald-600 transition-all"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Badges & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-[#051A24] font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> FSSAI Lic. No. 10026011000123
            </span>
            <span>•</span>
            <span>100% Recyclable UV Amber Glass</span>
            <span>•</span>
            <span>Zero Plastic Leaching</span>
          </div>

          <div className="text-center md:text-right text-slate-500">
            © {new Date().getFullYear()} Fitness Juice Bar India Private Limited. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Footer = React.memo(FooterComponent);
export default Footer;
