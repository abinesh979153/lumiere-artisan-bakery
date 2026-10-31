import React from 'react';
import { BAKERY_CRAFT_PILLARS } from '../data/products';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface OurCraftSectionProps {
  onReadFullStory: () => void;
}

export const OurCraftSection: React.FC<OurCraftSectionProps> = ({ onReadFullStory }) => {
  return (
    <section className="py-24 bg-[#FAF3EA] border-b border-[#E9D8C5]/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Sacred Disciplines of Lumière</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#201612] tracking-tight">
            Our Bread Demands Time. <br />
            <span className="italic font-normal text-[#C89558]">We Refuse to Rush It.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#39251F]/75 leading-relaxed">
            Industrial baking relies on chemical improvers, rapid commercial yeast, and pressurized ovens.
            We rebel by adhering to the four elemental pillars of classical French artisan boulangerie.
          </p>
        </div>

        {/* Split Grid: Craft Visual & Four Editorial Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Bakery Atelier Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E9D8C5] aspect-[4/3] sm:aspect-[16/11]">
              <img
                src="/src/assets/images/bakery_interior_craft_1793284039283.jpg"
                alt="Master Baker hand-shaping sourdough loaves inside the Lumière atelier"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#201612]/60 via-transparent to-transparent pointer-events-none" />

              {/* Photo Caption Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-[#FFF8F0]">
                <p className="text-[11px] uppercase tracking-widest text-[#C89558] font-semibold mb-1">
                  Atelier Lumière · 04:30 AM First Ferment
                </p>
                <p className="font-serif text-lg italic text-[#FFF8F0]/95">
                  "Flour, water, wild yeasts, and human hands. Nothing else enters our mixing bowls."
                </p>
              </div>
            </div>

            {/* Decorative Heritage Stamp */}
            <div className="hidden sm:flex absolute -bottom-6 -right-6 bg-[#201612] text-[#FFF8F0] p-5 rounded-xl border border-[#C89558]/40 shadow-xl max-w-xs items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#C89558] flex items-center justify-center font-serif text-sm text-[#C89558] shrink-0 font-bold">
                1993
              </div>
              <div>
                <p className="text-xs font-semibold text-[#FFF8F0]">French Bread Decree</p>
                <p className="text-[11px] text-[#FFF8F0]/70">Strict zero-additive adherence</p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Editorial Craft Pillars */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {BAKERY_CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-5 rounded-xl bg-[#FFF8F0] border border-[#E9D8C5]/70 hover:border-[#C89558]/50 transition-colors shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="font-serif text-2xl font-bold text-[#C89558] shrink-0 pt-0.5">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#201612] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#39251F]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <button
                onClick={onReadFullStory}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#201612] hover:text-[#C89558] transition-colors cursor-pointer group"
              >
                <span>Discover the history of our 14-year starter</span>
                <span className="w-6 h-[1px] bg-[#201612] group-hover:bg-[#C89558] transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
