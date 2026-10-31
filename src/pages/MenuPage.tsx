import React, { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCategory, Product } from '../types/bakery';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { productApi } from '../services/api';
import { Search, ShoppingBag, Eye, SlidersHorizontal, Clock, RotateCcw, Heart } from 'lucide-react';

interface MenuPageProps {
  initialCategory?: ProductCategory;
}

const CATEGORIES: ProductCategory[] = ['All', 'Croissants', 'Artisan Bread', 'Cakes', 'Pastries'];

export const MenuPage: React.FC<MenuPageProps> = ({ initialCategory = 'All' }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'alphabetical'>('featured');
  const [filterBestsellerOnly, setFilterBestsellerOnly] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);

  const { addToCart, setSelectedProductForModal, setIsCartOpen, setNotificationMessage } = useCart();
  const { user, wishlist, toggleWishlist, setAuthModalMode, setIsAuthModalOpen } = useAuth();

  useEffect(() => {
    const fetchLiveProducts = async () => {
      setIsLoading(true);
      try {
        const res = await productApi.getProducts();
        if (res.success && res.products?.length > 0) {
          setCatalogProducts(res.products);
        }
      } catch {
        // Fallback to static catalog if server is initializing
      } finally {
        setIsLoading(false);
      }
    };

    fetchLiveProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return catalogProducts.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (filterBestsellerOnly && !product.isBestseller) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesFrench = (product.frenchName || '').toLowerCase().includes(query);
        const matchesDesc = (product.description || '').toLowerCase().includes(query);
        const matchesIngredient = (product.ingredients || []).some((ing) => ing.toLowerCase().includes(query));
        if (!matchesName && !matchesFrench && !matchesDesc && !matchesIngredient) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'alphabetical') return a.name.localeCompare(b.name);
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    });
  }, [catalogProducts, selectedCategory, searchQuery, sortBy, filterBestsellerOnly]);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock !== undefined && product.stock <= 0) return;
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  const handleToggleWishlist = async (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const id = product._id || product.id;
    if (!user) {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
      return;
    }
    const isWish = wishlist.includes(id);
    const success = await toggleWishlist(id);
    if (success) {
      setNotificationMessage(isWish ? `Removed "${product.name}" from wishlist.` : `Saved "${product.name}" to your wishlist.`);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setFilterBestsellerOnly(false);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#FFF8F0] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-2">
            The Daily Hearth & Pâtisserie Menu
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#201612] tracking-tight mb-4">
            Artisan Collections
          </h1>
          <p className="text-sm text-[#39251F]/75 leading-relaxed">
            All baked items are produced fresh daily in limited morning batches from stone-milled grains and Normandy AOP butter.
          </p>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="bg-[#FAF3EA] rounded-2xl p-4 sm:p-6 border border-[#E9D8C5] shadow-sm mb-10 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sourdough, butter croissants, chocolate, almonds..."
                className="w-full px-4 py-2.5 pl-10 bg-[#FFF8F0] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] placeholder-[#39251F]/40 focus:outline-none focus:border-[#C89558] transition-colors"
              />
              <Search className="w-4 h-4 text-[#39251F]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#39251F]/50 hover:text-[#201612]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown & Bestseller Toggle */}
            <div className="flex flex-wrap items-center gap-3 self-end md:self-auto">
              <label className="flex items-center gap-2 text-xs text-[#39251F] cursor-pointer bg-[#FFF8F0] px-3 py-2 rounded-lg border border-[#E9D8C5]">
                <input
                  type="checkbox"
                  checked={filterBestsellerOnly}
                  onChange={(e) => setFilterBestsellerOnly(e.target.checked)}
                  className="rounded text-[#C89558] focus:ring-0"
                />
                <span className="font-medium">Bestsellers Only</span>
              </label>

              <div className="flex items-center gap-1.5 bg-[#FFF8F0] px-3 py-2 rounded-lg border border-[#E9D8C5]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C89558]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs text-[#201612] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured / Signature</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="alphabetical">Alphabetical</option>
                </select>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E9D8C5]/60">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#201612] text-[#FFF8F0] shadow-sm'
                    : 'bg-[#FFF8F0] text-[#39251F]/70 hover:text-[#201612] hover:bg-[#E9D8C5]/50 border border-[#E9D8C5]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info & Count */}
        <div className="flex items-center justify-between text-xs text-[#39251F]/60 mb-6">
          <span>
            Showing <strong>{filteredProducts.length}</strong> artisan creation{filteredProducts.length === 1 ? '' : 's'}
          </span>
          {(selectedCategory !== 'All' || searchQuery || filterBestsellerOnly) && (
            <button
              onClick={handleResetFilters}
              className="text-[#C89558] hover:text-[#201612] flex items-center gap-1 cursor-pointer font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5]">
            <p className="font-serif text-2xl text-[#201612] mb-2">No baked goods found</p>
            <p className="text-xs text-[#39251F]/70 max-w-sm mx-auto mb-6">
              We couldn't find items matching your criteria. Try adjusting your search or clearing active filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-[#201612] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#C89558] transition-colors cursor-pointer"
            >
              Show All Menu Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => {
              const id = product._id || product.id;
              const isWish = wishlist.includes(id);
              const isSoldOut = product.stock !== undefined && product.stock <= 0;
              const isLowStock = product.stock !== undefined && product.stock > 0 && product.stock <= (product.lowStockThreshold || 5);

              return (
                <article
                  key={id}
                  onClick={() => setSelectedProductForModal(product)}
                  className="group bg-[#FAF3EA]/80 rounded-xl overflow-hidden border border-[#E9D8C5] hover:border-[#C89558]/60 hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer relative"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF3EA]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />

                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-[#201612]/90 backdrop-blur-sm text-[#FFF8F0] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded font-medium">
                        {product.badge}
                      </span>
                    )}

                    {/* Stock badge */}
                    {isSoldOut ? (
                      <span className="absolute top-3 right-3 bg-rose-900/90 text-white text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-bold">
                        Sold Out
                      </span>
                    ) : isLowStock ? (
                      <span className="absolute top-3 right-3 bg-amber-800/90 text-white text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-bold">
                        Only {product.stock} Left
                      </span>
                    ) : null}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => handleToggleWishlist(product, e)}
                      className="absolute bottom-3 left-3 bg-[#FFF8F0]/90 backdrop-blur-sm text-[#201612] p-2 rounded-full opacity-80 hover:opacity-100 transition-opacity shadow-sm cursor-pointer"
                      title={isWish ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWish ? 'fill-rose-600 text-rose-600' : 'text-[#39251F]'}`} />
                    </button>

                    {/* Quick View Button */}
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

                  {/* Content */}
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

                    {/* Price & Add to Cart */}
                    <div className="pt-3 border-t border-[#E9D8C5]/60 flex items-center justify-between">
                      <span className="font-mono text-base font-bold text-[#201612] tabular-nums">
                        ${product.price.toFixed(2)}
                      </span>

                      <button
                        onClick={(e) => handleQuickAdd(product, e)}
                        disabled={isSoldOut}
                        className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded transition-colors active:scale-95 cursor-pointer ${
                          isSoldOut
                            ? 'bg-[#E9D8C5] text-[#39251F]/50 cursor-not-allowed'
                            : 'bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0]'
                        }`}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{isSoldOut ? 'Sold Out' : 'Add to Bag'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
