import React from 'react';
import { Instagram, Facebook, Compass, Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'menu' | 'story' | 'contact' | 'profile' | 'admin') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#201612] text-[#FFF8F0] pt-16 pb-12 border-t border-[#39251F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#39251F]/60">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <span className="font-serif text-3xl tracking-[0.2em] font-medium text-[#FFF8F0] block mb-2">
              LUMIÈRE
            </span>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#C89558] font-sans font-semibold mb-4">
              Artisan Boulangerie & Pâtisserie
            </p>
            <p className="text-xs text-[#FFF8F0]/70 leading-relaxed max-w-sm mb-6">
              Founded on the belief that real bread is an unhurried communion between stone-milled
              grains, living wild cultures, cultured Normandy butter, and roaring hearth fires.
            </p>
            <div className="flex items-center gap-3 text-[#C89558]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-[#39251F] hover:bg-[#C89558] hover:text-[#201612] transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-[#39251F] hover:bg-[#C89558] hover:text-[#201612] transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="w-8 h-8 rounded-full bg-[#39251F] hover:bg-[#C89558] hover:text-[#201612] transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Locations"
              >
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-widest text-[#C89558] font-bold mb-4">
              Atelier
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FFF8F0]/75">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FFF8F0] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('menu')}
                  className="hover:text-[#FFF8F0] transition-colors cursor-pointer"
                >
                  Menu & Collections
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('story')}
                  className="hover:text-[#FFF8F0] transition-colors cursor-pointer"
                >
                  Our Story & Levain
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#FFF8F0] transition-colors cursor-pointer"
                >
                  Visit & Courtyard
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('profile')}
                  className="hover:text-[#FFF8F0] transition-colors cursor-pointer text-[#C89558]"
                >
                  Patron Account
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="hover:text-[#FFF8F0] transition-colors cursor-pointer text-[#FFF8F0]/50"
                >
                  Admin Atelier
                </button>
              </li>
            </ul>
          </div>

          {/* Bakery Offerings */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-[#C89558] font-bold mb-4">
              Daily Specialities
            </h4>
            <ul className="space-y-2 text-xs text-[#FFF8F0]/75">
              <li>72h Butter Croissant Pur Beurre</li>
              <li>Ancient Khorasan Sourdough Boule</li>
              <li>Chocolatine Valrhona Guanaja 70%</li>
              <li>Tahitian Vanilla Mille-Feuille</li>
              <li>Breton Salted Caramel Kouign-Amann</li>
              <li>Bordeaux Copper Mold Cannelés</li>
            </ul>
          </div>

          {/* Hours & Locations */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-[#C89558] font-bold mb-4">
              Atelier Flagship
            </h4>
            <p className="text-xs text-[#FFF8F0]/80 mb-2">
              14 Rue Saint-Honoré, 75001 Paris<br />
              +33 (0) 1 42 68 55 00
            </p>
            <p className="text-xs text-[#FFF8F0]/60 mb-4">
              Mon–Fri: 07:00 – 19:00<br />
              Sat–Sun: 07:30 – 18:30
            </p>
            <p className="text-[11px] text-[#C89558]/80 italic">
              Pre-orders for weekend pastry boxes close Fridays at 16:00.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F0]/50">
          <p>© {new Date().getFullYear()} LUMIÈRE Artisan Bakery. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span>Natural Fermentation</span>
            <span>·</span>
            <span>Normandy AOP Butter</span>
            <span>·</span>
            <span>No Artificial Preservatives</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#C89558] hover:text-[#FFF8F0] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
