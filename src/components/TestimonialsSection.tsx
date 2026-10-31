import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFF8F0] border-b border-[#E9D8C5]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-2">
            Critical Acclaim & Devoted Patrons
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#201612] tracking-tight">
            Words from the Gastronomic World
          </h2>
          <p className="mt-3 text-sm text-[#39251F]/70">
            From Michelin-starred kitchens to discerning neighborhood regulars who queue at daybreak.
          </p>
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="p-8 rounded-2xl bg-[#FAF3EA]/80 border border-[#E9D8C5] flex flex-col justify-between shadow-sm relative group hover:border-[#C89558]/60 transition-colors"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-6 text-[#C89558]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C89558]" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="font-serif text-base sm:text-lg text-[#201612] leading-relaxed italic mb-8">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author & Verification */}
              <div className="pt-6 border-t border-[#E9D8C5]/60 flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-sm font-bold text-[#201612]">
                    {testimonial.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-[#39251F]/60 mt-0.5">
                    <span>{testimonial.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{testimonial.publicationOrCity}</span>
                  </div>
                </div>

                {testimonial.verifiedVisit && (
                  <span className="flex items-center gap-1 text-[11px] text-[#C89558] font-medium shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Press Accolade Strip */}
        <div className="mt-16 pt-10 border-t border-[#E9D8C5]/60 flex flex-wrap items-center justify-center gap-8 md:gap-16 text-[#39251F]/50 text-xs uppercase tracking-widest font-semibold">
          <span>Featured in Le Figaro Gastronomie</span>
          <span className="hidden sm:inline">·</span>
          <span>World Pastry Award Winner</span>
          <span className="hidden sm:inline">·</span>
          <span>Gault & Millau 3-Hat Boulangerie</span>
          <span className="hidden sm:inline">·</span>
          <span>Relais Desserts Affiliate</span>
        </div>
      </div>
    </section>
  );
};
