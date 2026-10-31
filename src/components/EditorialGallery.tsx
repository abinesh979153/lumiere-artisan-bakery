import React, { useState } from 'react';
import { Camera, X, Maximize2 } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  time: string;
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'The Dawn Lamination',
    caption: 'Folds of Normandy cultured butter encased within 72-hour cold-fermented dough.',
    time: '03:45 AM',
    image: '/src/assets/images/hero_artisan_croissant_1793284035531.jpg',
  },
  {
    id: 'g-2',
    title: 'Hearth Blistering',
    caption: 'Volcanic stone radiation caramelizing ancient flour sugars into a dark mahogany crust.',
    time: '05:15 AM',
    image: '/src/assets/images/product_sourdough_loaf_1793284036907.jpg',
  },
  {
    id: 'g-3',
    title: 'Valrhona Chocolate Core',
    caption: 'Pure single-origin Guanaja chocolate bars tucked within tender laminated ribbons.',
    time: '05:50 AM',
    image: '/src/assets/images/product_pain_au_chocolat_1793284037034.jpg',
  },
  {
    id: 'g-4',
    title: 'The Patisserie Glaze',
    caption: 'Precision mirror glaze poured over Madagascan vanilla and caramel entremets.',
    time: '06:20 AM',
    image: '/src/assets/images/product_patisserie_cake_1793284037924.jpg',
  },
  {
    id: 'g-5',
    title: 'Flour Dust & Sunlight',
    caption: 'Morning light piercing the steam of the first oven unloading at 14 Rue Saint-Honoré.',
    time: '06:55 AM',
    image: '/src/assets/images/bakery_interior_craft_1793284039283.jpg',
  },
];

export const EditorialGallery: React.FC = () => {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section className="py-20 bg-[#FAF3EA] border-b border-[#E9D8C5]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold mb-2">
            <Camera className="w-3.5 h-3.5" />
            <span>Behind The Scenes</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#201612] tracking-tight">
            Moments in the Atelier
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#39251F]/70">
            A quiet visual chronicle of fire, flour, and flour-dusted hands before the city wakes.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Main Large Feature Card */}
          <div
            onClick={() => setActiveItem(GALLERY_ITEMS[4])}
            className="lg:col-span-8 group relative rounded-xl overflow-hidden cursor-pointer aspect-[16/10] bg-[#201612] shadow-sm border border-[#E9D8C5]"
          >
            <img
              src={GALLERY_ITEMS[4].image}
              alt={GALLERY_ITEMS[4].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-[#FFF8F0] flex items-end justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558]">
                  {GALLERY_ITEMS[4].time}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium mt-1">
                  {GALLERY_ITEMS[4].title}
                </h3>
                <p className="text-xs text-[#FFF8F0]/80 max-w-md hidden sm:block mt-1">
                  {GALLERY_ITEMS[4].caption}
                </p>
              </div>
              <Maximize2 className="w-4 h-4 text-[#FFF8F0]/70 group-hover:text-[#FFF8F0] transition-colors shrink-0" />
            </div>
          </div>

          {/* Right Column 2 Cards */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div
              onClick={() => setActiveItem(GALLERY_ITEMS[0])}
              className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[4/3] bg-[#201612] shadow-sm border border-[#E9D8C5]"
            >
              <img
                src={GALLERY_ITEMS[0].image}
                alt={GALLERY_ITEMS[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#FFF8F0]">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558]">
                  {GALLERY_ITEMS[0].time}
                </span>
                <h3 className="font-serif text-lg font-medium mt-0.5">
                  {GALLERY_ITEMS[0].title}
                </h3>
              </div>
            </div>

            <div
              onClick={() => setActiveItem(GALLERY_ITEMS[1])}
              className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[4/3] bg-[#201612] shadow-sm border border-[#E9D8C5]"
            >
              <img
                src={GALLERY_ITEMS[1].image}
                alt={GALLERY_ITEMS[1].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#FFF8F0]">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558]">
                  {GALLERY_ITEMS[1].time}
                </span>
                <h3 className="font-serif text-lg font-medium mt-0.5">
                  {GALLERY_ITEMS[1].title}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {activeItem && (
          <div
            className="fixed inset-0 z-50 bg-[#201612]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
            onClick={() => setActiveItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#FFF8F0] rounded-2xl overflow-hidden shadow-2xl border border-[#E9D8C5]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-[#201612]/80 text-[#FFF8F0] hover:bg-[#201612] rounded-full transition-colors cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#201612]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-[#FFF8F0] border-t border-[#E9D8C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-mono tracking-widest text-[#C89558]">
                    {activeItem.time} · Master Baker Archive
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#201612] mt-0.5">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-[#39251F]/80 mt-1 max-w-xl">
                    {activeItem.caption}
                  </p>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="px-5 py-2.5 bg-[#201612] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-[#C89558] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  Return to Atelier
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
