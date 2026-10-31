import React, { useState, useRef } from 'react';
import { ArrowRight, Clock, Award, Flame, Wheat } from 'lucide-react';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onExploreStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreMenu, onExploreStory }) => {
  const heroCardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroCardRef.current) return;
    const rect = heroCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Normalized smooth tilt angles (-10 to 10 deg)
    setTilt({
      x: -(y / (rect.height / 2)) * 8,
      y: (x / (rect.width / 2)) * 8,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF8F0] via-[#FAF3EA] to-[#FFF8F0] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#E9D8C5]/70">
      {/* Subtle warm ambient lighting glow behind visual */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#C89558]/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#E9D8C5]/30 rounded-full blur-2xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Editorial Typography & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Editorial Kicker */}
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold mb-4">
              <span className="w-8 h-[1px] bg-[#C89558]" />
              <span>Haute Boulangerie & Pâtisserie</span>
            </div>

            {/* Main Animated Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#201612] leading-[1.12] tracking-tight mb-6 text-balance">
              Crafted Slowly. <br />
              <span className="italic font-normal text-[#C89558]">Savoured Forever.</span>
            </h1>

            {/* Editorial Prose */}
            <p className="text-base sm:text-lg text-[#39251F]/80 leading-relaxed font-normal max-w-xl mb-8">
              In an impatient world, we honor the timeless sanctity of slow baking.
              Laminated by hand with 84% butterfat Normandy AOP butter and cold-fermented
              for 72 hours, each golden pastry is a testament to unhurried French perfection.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <button
                onClick={onExploreMenu}
                className="px-8 py-4 bg-[#201612] text-[#FFF8F0] text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-[#39251F] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer shadow-md group"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4 text-[#C89558] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreStory}
                className="px-8 py-4 bg-transparent border border-[#39251F]/30 text-[#201612] text-sm font-medium tracking-wider uppercase rounded-sm hover:bg-[#E9D8C5]/30 active:scale-[0.98] transition-all flex items-center justify-center cursor-pointer"
              >
                Our Story & Craft
              </button>
            </div>

            {/* Baker's Morning Dispatch info */}
            <div className="pt-6 border-t border-[#E9D8C5] flex items-center gap-6 text-xs text-[#39251F]/70">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C89558]" />
                <span>Next Warm Batch: <strong>11:30 AM</strong></span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Award className="w-4 h-4 text-[#C89558]" />
                <span>Award of Excellence 2026</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Perspective Floating Croissant Visual */}
          <div className="lg:col-span-6 flex justify-center items-center perspective-1000">
            <div
              ref={heroCardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-lg transition-transform duration-300 ease-out transform-style-3d cursor-pointer"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {/* Floating Depth Card */}
              <div className="relative rounded-2xl p-4 sm:p-6 bg-gradient-to-br from-[#FFF8F0] via-[#F8EFE4] to-[#E9D8C5]/60 shadow-[0_25px_60px_-15px_rgba(57,37,31,0.25)] border border-[#E9D8C5]">
                {/* 3D Floating Product Image */}
                <div className="relative rounded-xl overflow-hidden aspect-square shadow-inner bg-[#FAF3EA]">
                  <img
                    src="/src/assets/images/hero_artisan_croissant_1793284035531.jpg"
                    alt="Lumière Signature Golden Butter Croissant"
                    className={`w-full h-full object-cover object-center transform transition-transform duration-700 ease-out ${
                      isHovered ? 'scale-105' : 'scale-100'
                    }`}
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />

                  {/* Soft vignette scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#201612]/30 via-transparent to-transparent pointer-events-none" />

                  {/* Product Title Banner overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#FFF8F0]/95 backdrop-blur-md px-4 py-3 rounded-lg border border-[#E9D8C5] flex items-center justify-between shadow-sm">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#C89558] font-bold">Chef's Signature</p>
                      <p className="font-serif text-lg font-semibold text-[#201612]">Le Croissant Pur Beurre</p>
                    </div>
                    <span className="font-serif text-xl font-bold text-[#39251F] tabular-nums">$4.80</span>
                  </div>
                </div>

                {/* Floating Credential Tag 1: Top Left */}
                <div
                  className="absolute -top-4 -left-3 sm:-left-6 bg-[#201612] text-[#FFF8F0] px-4 py-2.5 rounded-lg shadow-xl border border-[#C89558]/30 flex items-center gap-2 transform transition-transform duration-500"
                  style={{
                    transform: `translateZ(40px) translate(${tilt.y * 1.2}px, ${-tilt.x * 1.2}px)`,
                  }}
                >
                  <Wheat className="w-4 h-4 text-[#C89558]" />
                  <div className="text-left">
                    <p className="text-[9px] uppercase tracking-wider text-[#C89558]">Origin Heritage</p>
                    <p className="text-xs font-semibold">Normandy AOP 84%</p>
                  </div>
                </div>

                {/* Floating Credential Tag 2: Bottom Right */}
                <div
                  className="absolute -bottom-4 -right-3 sm:-right-6 bg-[#FFF8F0] text-[#201612] px-4 py-2.5 rounded-lg shadow-xl border border-[#E9D8C5] flex items-center gap-2 transform transition-transform duration-500"
                  style={{
                    transform: `translateZ(45px) translate(${-tilt.y * 1.2}px, ${tilt.x * 1.2}px)`,
                  }}
                >
                  <Flame className="w-4 h-4 text-[#C89558]" />
                  <div className="text-left">
                    <p className="text-[9px] uppercase tracking-wider text-[#C89558]">Slow Fermentation</p>
                    <p className="text-xs font-semibold text-[#39251F]">72-Hour Cold Rest</p>
                  </div>
                </div>
              </div>

              {/* Realistic Ground Contact Shadow */}
              <div className="w-[85%] h-8 bg-[#39251F]/20 mx-auto rounded-full blur-xl -mt-4 transform scale-y-50" />
            </div>
          </div>
        </div>

        {/* 4-Column Full-Width Trust & Craft Strip below Hero */}
        <div className="mt-16 pt-10 border-t border-[#E9D8C5] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-lg bg-[#FAF3EA]/60 border border-[#E9D8C5]/50">
            <p className="font-serif text-2xl font-semibold text-[#201612] mb-1">72 Hours</p>
            <p className="text-xs uppercase tracking-wider text-[#39251F]/70">Cold Fermentation</p>
          </div>
          <div className="p-4 rounded-lg bg-[#FAF3EA]/60 border border-[#E9D8C5]/50">
            <p className="font-serif text-2xl font-semibold text-[#201612] mb-1">100%</p>
            <p className="text-xs uppercase tracking-wider text-[#39251F]/70">Normandy AOP Butter</p>
          </div>
          <div className="p-4 rounded-lg bg-[#FAF3EA]/60 border border-[#E9D8C5]/50">
            <p className="font-serif text-2xl font-semibold text-[#201612] mb-1">14 Years</p>
            <p className="text-xs uppercase tracking-wider text-[#39251F]/70">Heritage Levain Mother</p>
          </div>
          <div className="p-4 rounded-lg bg-[#FAF3EA]/60 border border-[#E9D8C5]/50">
            <p className="font-serif text-2xl font-semibold text-[#201612] mb-1">250°C</p>
            <p className="text-xs uppercase tracking-wider text-[#39251F]/70">Volcanic Stone Hearth</p>
          </div>
        </div>
      </div>
    </section>
  );
};
