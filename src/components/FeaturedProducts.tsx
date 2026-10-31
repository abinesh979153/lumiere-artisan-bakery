import React, { useState, useEffect } from 'react';
import { ShoppingBag, Eye, Star, Clock } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types/bakery';
import { useCart } from '../context/CartContext';
import { productApi } from '../services/api';

interface FeaturedProductsProps {
  onViewAllMenu: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onViewAllMenu }) => {
  const { addToCart, setSelectedProductForModal, setIsCartOpen } = useCart();
  const [items, setItems] = useState<Product[]>(PRODUCTS.filter((p) => p.isBestseller).slice(0, 4));

  useEffect(() => {
    let isMounted = true;
    productApi.getProducts({ bestseller: true, limit: 4 })
      .then((res) => {
        if (isMounted && res.data?.products && res.data.products.length > 0) {
          setItems(res.data.products.slice(0, 4));
        }
      })
      .catch(() => {
        // Fallback already in initial state
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <section className="py-20 bg-[#FFF8F0] border-b border-[#E9D8C5]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C89558] font-semibold mb-2">
              <span>The Master Baker's Selection</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#201612] tracking-tight">
              Featured Bestsellers
            </h2>
            <p className="mt-2 text-sm text-[#39251F]/70 max-w-xl">
              Baked fresh at sunrise each morning in strictly limited daily quantities.
              Once our hearth cools, we rest until the next dawn.
            </p>
          </div>

          <button
            onClick={onViewAllMenu}
            className="text-xs uppercase tracking-wider font-semibold text-[#201612] hover:text-[#C89558] flex items-center gap-2 transition-colors cursor-pointer self-start md:self-auto py-2 group"
          >
            <span>View Complete Collection</span>
            <span className="w-6 h-[1px] bg-[#201612] group-hover:bg-[#C89558] transition-colors" />
          </button>
        </div>

        {/* 4-Column Grid of Bestsellers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((product) => (
            <article
              key={product.id || (product as any)._id}
              onClick={() => setSelectedProductForModal(product)}
              className="group bg-[#FAF3EA]/80 rounded-xl overflow-hidden border border-[#E9D8C5]/80 hover:border-[#C89558]/60 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Product Image Slot (65-70% visual focus) */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF3EA]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Subtle scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

                {/* Badge if present */}
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-[#201612]/90 backdrop-blur-sm text-[#FFF8F0] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded font-medium">
                    {product.badge}
                  </span>
                )}

                {/* Quick View Button on Hover */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProductForModal(product);
                  }}
                  className="absolute bottom-3 right-3 bg-[#FFF8F0]/90 backdrop-blur-sm text-[#201612] p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md hover:bg-[#FFF8F0] cursor-pointer"
                  title="Quick View Details"
                  aria-label={`Quick view ${product.name}`}
                >
                  <Eye className="w-4 h-4 text-[#39251F]" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#39251F]/60 mb-1">
                    <span className="uppercase tracking-widest">{product.category}</span>
                    {product.fermentationTime && (
                      <span className="flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-[#C89558]" />
                        {product.fermentationTime}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-[#201612] group-hover:text-[#C89558] transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs italic text-[#39251F]/60 mb-2 font-serif">
                    {product.frenchName}
                  </p>

                  <p className="text-xs text-[#39251F]/75 line-clamp-2 leading-relaxed mb-4">
                    {product.description}
                  </p>
                </div>

                {/* Price and Add to Cart Action */}
                <div className="pt-3 border-t border-[#E9D8C5]/60 flex items-center justify-between gap-3">
                  <span className="font-mono text-base font-bold text-[#201612] tabular-nums">
                    ${product.price.toFixed(2)}
                  </span>

                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-medium rounded transition-colors active:scale-95 cursor-pointer"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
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
