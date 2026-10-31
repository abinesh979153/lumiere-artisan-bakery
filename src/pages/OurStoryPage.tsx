import React from 'react';
import { Sparkles, Wheat, Heart, Flame, Shield, ArrowRight } from 'lucide-react';

interface OurStoryPageProps {
  onNavigateMenu: () => void;
}

const MILESTONES = [
  {
    year: '2012',
    title: 'The Birth of Céleste',
    description: 'Master Baker Julian cultivates our wild levain mother in Provence using organic Muscat grape skins and spring water.'
  },
  {
    year: '2016',
    title: 'Stone Mill Alliances',
    description: 'Partnered with fifth-generation French family millers in Beauce to mill ancient Khorasan and Rouge de Bordeaux grains on bespoke granite stones.'
  },
  {
    year: '2020',
    title: 'The Volcanic Hearth',
    description: 'Installed our custom four-deck volcanic stone deck oven, delivering uniform thermal radiant convection with zero industrial fan turbulence.'
  },
  {
    year: '2026',
    title: 'LUMIÈRE Today',
    description: 'A sanctuary of slow baking, serving over 1,200 hand-laminated viennoiseries and hearth boules daily to lovers of honest gastronomy.'
  }
];

export const OurStoryPage: React.FC<OurStoryPageProps> = ({ onNavigateMenu }) => {
  return (
    <div className="py-12 sm:py-16 bg-[#FFF8F0] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-3">
            Heritage & Philosophy
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#201612] tracking-tight mb-6">
            The Sanctity of Slow Bread
          </h1>
          <p className="text-base sm:text-lg text-[#39251F]/80 leading-relaxed font-normal">
            LUMIÈRE was founded on a singular conviction: that bread is not merely food,
            but a sacred dialogue between human patience, living wild organisms, and fertile earth.
          </p>
        </div>

        {/* Large Editorial Panoramic Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E9D8C5] mb-20 aspect-[16/8] max-h-[550px] bg-[#201612]">
          <img
            src="/src/assets/images/bakery_interior_craft_1793284039283.jpg"
            alt="The Master Baker working at dawn in the Lumière atelier"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 text-[#FFF8F0]">
            <p className="text-xs uppercase tracking-widest text-[#C89558] font-semibold mb-1">
              Atelier Lumière · Paris 1er
            </p>
            <p className="font-serif text-xl sm:text-3xl max-w-2xl text-balance">
              "We measure time not in minutes or hours, but in the slow expansion of wild bubbles."
            </p>
          </div>
        </div>

        {/* The 3 Core Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="p-8 rounded-2xl bg-[#FAF3EA] border border-[#E9D8C5] shadow-sm">
            <Wheat className="w-8 h-8 text-[#C89558] mb-4" />
            <h3 className="font-serif text-2xl font-bold text-[#201612] mb-3">
              Living Heritage Flours
            </h3>
            <p className="text-xs sm:text-sm text-[#39251F]/80 leading-relaxed">
              Modern industrial white flour is shelf-stable because its living germ has been removed.
              We source unbleached, freshly stone-milled grains that retain all natural enzymes, vitamins,
              and nuanced terroir notes.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#FAF3EA] border border-[#E9D8C5] shadow-sm">
            <Heart className="w-8 h-8 text-[#C89558] mb-4" />
            <h3 className="font-serif text-2xl font-bold text-[#201612] mb-3">
              Normandy AOP Butter
            </h3>
            <p className="text-xs sm:text-sm text-[#39251F]/80 leading-relaxed">
              Our croissants contain nothing but 84% butterfat Normandy butter, churned from cream
              fermented with lactic cultures. It gives our laminated pastry its distinctive acoustic crunch
              and buttery, hazelnut finish.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#FAF3EA] border border-[#E9D8C5] shadow-sm">
            <Flame className="w-8 h-8 text-[#C89558] mb-4" />
            <h3 className="font-serif text-2xl font-bold text-[#201612] mb-3">
              The 14-Year Starter
            </h3>
            <p className="text-xs sm:text-sm text-[#39251F]/80 leading-relaxed">
              Named "Céleste", our levain mother has been fed twice every 24 hours since 2012.
              This biodiverse colony of wild yeasts and lactobacilli produces exceptional open crumb
              and sustained sourdough digestibility.
            </p>
          </div>
        </div>

        {/* Timeline of Milestones */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-2">
              Chronicles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#201612]">
              The Journey of Our Atelier
            </h2>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:w-[1px] before:bg-[#E9D8C5]">
            {MILESTONES.map((milestone, idx) => (
              <div
                key={milestone.year}
                className={`relative flex flex-col md:flex-row items-start ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Center marker */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#FFF8F0] border-2 border-[#C89558] flex items-center justify-center z-10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#201612]" />
                </div>

                {/* Content Box */}
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                  <div className="p-6 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5] shadow-sm">
                    <span className="font-mono text-sm font-bold text-[#C89558] block mb-1">
                      {milestone.year}
                    </span>
                    <h4 className="font-serif text-xl font-semibold text-[#201612] mb-2">
                      {milestone.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#39251F]/80 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Callout & Menu Link */}
        <div className="bg-[#201612] text-[#FFF8F0] rounded-2xl p-8 sm:p-12 text-center max-w-3xl mx-auto">
          <Sparkles className="w-8 h-8 text-[#C89558] mx-auto mb-4" />
          <h3 className="font-serif text-3xl sm:text-4xl font-semibold mb-3">
            Taste The Difference of Time
          </h3>
          <p className="text-xs sm:text-sm text-[#FFF8F0]/70 max-w-lg mx-auto mb-6">
            Every loaf and pastry in our morning collection has undergone between 36 and 72 hours of patience.
          </p>
          <button
            onClick={onNavigateMenu}
            className="px-8 py-3.5 bg-[#C89558] hover:bg-[#B78245] text-[#201612] text-xs font-semibold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 cursor-pointer shadow-md"
          >
            <span>Explore The Daily Bake</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
