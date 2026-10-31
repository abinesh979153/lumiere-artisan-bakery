import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

const ANNOUNCEMENTS = [
  'Fresh morning bake out of the volcanic hearth at 7:00 AM daily',
  'Complimentary boutique local delivery on orders above $45.00',
  'Hand-laminated exclusively with 84% butterfat Normandy AOP cultured butter',
  'Private patisserie masterclasses now open for reservation this winter'
];

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-[#201612] text-[#FFF8F0] text-xs py-2.5 px-4 relative z-50 border-b border-[#39251F]/40 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:flex items-center gap-2 text-[#C89558]">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span className="uppercase tracking-widest text-[10px] font-semibold">Artisan Atelier</span>
        </div>

        <div className="flex-1 text-center font-medium tracking-wide transition-opacity duration-500 min-h-[1.25rem] flex items-center justify-center">
          <span className="truncate max-w-xl text-[#FFF8F0]/90">
            {ANNOUNCEMENTS[currentIndex]}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#menu"
            className="hidden md:inline-flex items-center gap-1 text-[#C89558] hover:text-[#FFF8F0] transition-colors text-[11px] font-medium uppercase tracking-wider"
          >
            Order Now <ArrowRight className="w-3 h-3" />
          </a>
          <button
            onClick={() => setIsVisible(false)}
            className="text-[#FFF8F0]/60 hover:text-[#FFF8F0] p-0.5 rounded transition-colors"
            aria-label="Dismiss announcement bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
