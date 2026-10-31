import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCategory, Product } from '../types/bakery';
import { useCart } from '../context/CartContext';
import { ArrowRight, ShoppingBag, Eye } from 'lucide-react';

interface CategoryShowcaseProps {
  onOpenShopCategory: (category: ProductCategory) => void;
}

const CATEGORIES: ProductCategory[] = ['Croissants', 'Artisan Bread', 'Cakes', 'Pastries'];

export const CategoryShowcase: React.FC<CategoryShowcaseProps> = ({ onOpenShopCategory }) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Croissants');
  const { addToCart, setSelectedProductForModal, setIsCartOpen } = useCart();

  const categoryProducts = PRODUCTS.filter((p) => p.category === activeCategory).slice(0, 3);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <section className="py-20 bg-[#FFF8F0] border-b border-[#E9D8C5]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C89558] font-semibold block mb-2">
              Curated Collections
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#201612] tracking-tight">
              Explore by Category
            </h2>
          </div>

          {/* Interactive Category Segmented Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF3EA] rounded-lg border border-[#E9D8C5]">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#201612] text-[#FFF8F0] shadow-sm'
                    : 'text-[#39251F]/70 hover:text-[#201612] hover:bg-[#E9D8C5]/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Category Description Banner */}
        <div className="mb-8 p-4 rounded-lg bg-[#FAF3EA]/60 border border-[#E9D8C5]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#39251F]/80">
          <span>
            {activeCategory === 'Croissants' && 'Laminated with cultured Normandy butter and proved for 72 hours for an airy honeycomb structure.'}
            {activeCategory === 'Artisan Bread' && 'Naturally leavened with our 14-year starter and baked on volcanic stone hearths.'}
            {activeCategory === 'Cakes' && 'Haute patisserie entremets layered with Valrhona grands crus chocolates and pure vanilla caviar.'}
            {activeCategory === 'Pastries' && 'Golden caramelized Breton pastries, spiced cardamom knots, and traditional French delicacies.'}
          </span>
          <button
            onClick={() => onOpenShopCategory(activeCategory)}
            className="text-[#C89558] hover:text-[#201612] font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>View All {activeCategory}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categoryProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => setSelectedProductForModal(product)}
              className="group bg-[#FAF3EA] rounded-xl overflow-hidden border border-[#E9D8C5] hover:border-[#C89558]/60 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF3EA]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProductForModal(product);
                  }}
                  className="absolute bottom-3 right-3 bg-[#FFF8F0]/90 backdrop-blur-sm text-[#201612] p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md hover:bg-[#FFF8F0] cursor-pointer"
                  title="View Details"
                >
                  <Eye className="w-4 h-4 text-[#39251F]" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#201612] group-hover:text-[#C89558] transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs italic text-[#39251F]/60 mb-2 font-serif">
                    {product.frenchName}
                  </p>
                  <p className="text-xs text-[#39251F]/70 line-clamp-2 leading-relaxed mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E9D8C5]/60 flex items-center justify-between">
                  <span className="font-mono text-base font-bold text-[#201612] tabular-nums">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-medium rounded transition-colors active:scale-95 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
