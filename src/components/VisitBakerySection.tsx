import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink, Check, Copy } from 'lucide-react';

export const VisitBakerySection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [showDirectionsModal, setShowDirectionsModal] = useState(false);

  const address = '14 Rue Saint-Honoré, 75001 Paris, France';

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-24 bg-[#FAF3EA] border-b border-[#E9D8C5]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Hours & Address Details */}
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-2">
              The Flagship Atelier
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#201612] tracking-tight mb-4">
              Step Inside Our Bakery
            </h2>
            <p className="text-sm text-[#39251F]/80 leading-relaxed mb-8">
              The aroma of toasted butter, bubbling sourdough, and fresh espresso greets
              you at our threshold. Seating is available inside our sunlit courtyard or takeaway.
            </p>

            {/* Live Status Pill */}
            <div className="p-3.5 bg-[#FFF8F0] rounded-xl border border-[#E9D8C5] mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                <span className="text-xs font-semibold text-[#201612]">Atelier Open Today</span>
              </div>
              <span className="text-xs font-mono text-[#39251F]/70">07:00 — 19:00</span>
            </div>

            {/* Opening Hours Schedule */}
            <div className="bg-[#FFF8F0] rounded-xl p-5 border border-[#E9D8C5] mb-6">
              <h3 className="text-xs uppercase tracking-widest text-[#201612] font-bold mb-3 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C89558]" />
                <span>Baking Schedule & Service Hours</span>
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#E9D8C5]/40">
                  <span className="text-[#39251F]">Monday – Friday</span>
                  <span className="font-mono font-medium text-[#201612]">07:00 — 19:00</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E9D8C5]/40">
                  <span className="text-[#39251F]">Saturday (Weekend Feast)</span>
                  <span className="font-mono font-medium text-[#201612]">07:30 — 18:30</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#39251F]">Sunday (Artisan Brunch)</span>
                  <span className="font-mono font-medium text-[#201612]">08:00 — 16:00</span>
                </div>
              </div>
            </div>

            {/* Address & Quick Actions */}
            <div className="bg-[#FFF8F0] rounded-xl p-5 border border-[#E9D8C5] flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C89558] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#201612]">Flagship Bakery & Tea Salon</p>
                  <p className="text-xs text-[#39251F]/80">{address}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#E9D8C5]/40">
                <button
                  onClick={handleCopyAddress}
                  className="flex-1 py-2 px-3 bg-[#FAF3EA] hover:bg-[#E9D8C5]/50 text-[#201612] text-xs font-medium rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#C89558]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setShowDirectionsModal(true)}
                  className="flex-1 py-2 px-3 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-medium rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic Artisan Map Placeholder & Visual */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#E9D8C5] bg-[#EFE4D6] aspect-[16/11] sm:aspect-[16/10] flex flex-col justify-between p-6">
              {/* Stylized Map Grid Canvas */}
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage: `
                    radial-gradient(#C89558 1px, transparent 1px),
                    linear-gradient(to right, #D8C3AC 1px, transparent 1px),
                    linear-gradient(to bottom, #D8C3AC 1px, transparent 1px)
                  `,
                  backgroundSize: '32px 32px, 64px 64px, 64px 64px',
                }}
              />

              {/* Decorative Seine River line & streets rendering */}
              <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none">
                <path
                  d="M0,80 Q250,140 500,90 T900,120"
                  fill="none"
                  stroke="#39251F"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                <line x1="120" y1="0" x2="160" y2="500" stroke="#FFF8F0" strokeWidth="8" />
                <line x1="320" y1="0" x2="380" y2="500" stroke="#FFF8F0" strokeWidth="12" />
                <line x1="0" y1="220" x2="900" y2="240" stroke="#FFF8F0" strokeWidth="10" />
              </svg>

              {/* Map Header Card */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="bg-[#FFF8F0]/95 backdrop-blur-md px-4 py-2 rounded-lg border border-[#E9D8C5] shadow-sm">
                  <p className="text-[10px] uppercase tracking-widest text-[#C89558] font-bold">1st Arrondissement</p>
                  <p className="text-xs font-semibold text-[#201612]">Palais-Royal / Saint-Honoré</p>
                </div>
                <div className="bg-[#201612] text-[#FFF8F0] px-3 py-1.5 rounded-lg text-xs font-mono">
                  48.8637° N, 2.3361° E
                </div>
              </div>

              {/* Central Map Marker */}
              <div className="relative z-10 self-center flex flex-col items-center">
                <div className="relative">
                  <div className="w-12 h-12 bg-[#201612] text-[#C89558] rounded-full flex items-center justify-center shadow-2xl border-2 border-[#C89558] animate-bounce">
                    <MapPin className="w-6 h-6 fill-[#C89558] text-[#201612]" />
                  </div>
                  <div className="w-8 h-2 bg-[#39251F]/30 rounded-full blur-sm mx-auto mt-1" />
                </div>
                <div className="mt-2 bg-[#FFF8F0] text-[#201612] px-3.5 py-1.5 rounded-full shadow-lg border border-[#E9D8C5] text-xs font-bold tracking-wider uppercase font-serif">
                  LUMIÈRE Flagship
                </div>
              </div>

              {/* Map Footer Strip with Metro / Transit info */}
              <div className="relative z-10 bg-[#FFF8F0]/95 backdrop-blur-md p-4 rounded-xl border border-[#E9D8C5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-sm">
                <div>
                  <span className="font-semibold text-[#201612]">Nearest Metro: </span>
                  <span className="text-[#39251F]/80">Palais Royal - Musée du Louvre (Lines 1 & 7) · 3 min walk</span>
                </div>
                <button
                  onClick={() => setShowDirectionsModal(true)}
                  className="text-[#C89558] hover:text-[#201612] font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>Interactive Guide</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Directions Modal */}
        {showDirectionsModal && (
          <div
            className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setShowDirectionsModal(false)}
          >
            <div
              className="bg-[#FFF8F0] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-[#E9D8C5] shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-serif text-2xl font-bold text-[#201612] mb-2">
                Directions to LUMIÈRE
              </h3>
              <p className="text-xs sm:text-sm text-[#39251F]/80 mb-6">
                Located near the Jardin des Tuileries and the Comédie-Française on Rue Saint-Honoré.
              </p>

              <div className="space-y-4 text-xs text-[#39251F] mb-6">
                <div className="p-3 bg-[#FAF3EA] rounded-lg border border-[#E9D8C5]/70">
                  <p className="font-bold text-[#201612] mb-1">By Metro</p>
                  <p>Line 1 or Line 7 to station "Palais Royal - Musée du Louvre". Take Exit 1 (Rue de Rivoli), walk 200m north onto Rue Saint-Honoré.</p>
                </div>
                <div className="p-3 bg-[#FAF3EA] rounded-lg border border-[#E9D8C5]/70">
                  <p className="font-bold text-[#201612] mb-1">By Taxi / Rideshare</p>
                  <p>Request drop-off at corner of Rue Saint-Honoré & Rue de l'Échelle.</p>
                </div>
                <div className="p-3 bg-[#FAF3EA] rounded-lg border border-[#E9D8C5]/70">
                  <p className="font-bold text-[#201612] mb-1">Bicycle & Valet</p>
                  <p>Vélib’ station #1018 located directly opposite our courtyard entry.</p>
                </div>
              </div>

              <button
                onClick={() => setShowDirectionsModal(false)}
                className="w-full py-3 bg-[#201612] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#C89558] transition-colors cursor-pointer"
              >
                Close Directions
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
