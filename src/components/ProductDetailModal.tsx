import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Plus, Minus, Clock, Flame, Sparkles, AlertTriangle, Heart, Star, Send, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { reviewApi } from '../services/api';
import { ProductReview } from '../types/bakery';

export const ProductDetailModal: React.FC = () => {
  const { selectedProductForModal, setSelectedProductForModal, addToCart, setIsCartOpen, setNotificationMessage } = useCart();
  const { user, wishlist, toggleWishlist, setAuthModalMode, setIsAuthModalOpen } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');

  // Reviews state
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const product = selectedProductForModal;
  const prodId = product ? (product._id || product.id) : '';
  const isWishlisted = prodId ? wishlist.includes(prodId) : false;

  useEffect(() => {
    setQuantity(1);
    setAddedSuccess(false);
    setActiveTab('details');
    setNewComment('');
    setReviewSuccess(false);

    if (prodId) {
      loadReviews(prodId);
    }
  }, [selectedProductForModal, prodId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProductForModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSelectedProductForModal]);

  const loadReviews = async (id: string) => {
    setIsLoadingReviews(true);
    try {
      const res = await reviewApi.getProductReviews(id);
      if (res.success && res.reviews) {
        setReviews(res.reviews);
      }
    } catch (err) {
      console.warn('Reviews load error:', err);
    } finally {
      setIsLoadingReviews(false);
    }
  };

  if (!selectedProductForModal || !product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedSuccess(true);
    setTimeout(() => {
      setSelectedProductForModal(null);
      setIsCartOpen(true);
    }, 400);
  };

  const handleToggleWishlist = async () => {
    if (!user) {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
      return;
    }
    const success = await toggleWishlist(prodId);
    if (success) {
      setNotificationMessage(
        isWishlisted ? `Removed "${product.name}" from wishlist.` : `Saved "${product.name}" to your wishlist.`
      );
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
      return;
    }

    if (!newComment.trim()) return;

    setIsSubmittingReview(true);
    try {
      const res = await reviewApi.addReview({
        productId: prodId,
        rating: newRating,
        comment: newComment.trim(),
      });

      if (res.success) {
        setReviewSuccess(true);
        setNewComment('');
        loadReviews(prodId);
        setTimeout(() => setReviewSuccess(false), 3500);
      }
    } catch (err: any) {
      alert(err.message || 'Error submitting review.');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
      onClick={() => setSelectedProductForModal(null)}
    >
      <div
        className="relative bg-[#FFF8F0] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E9D8C5] my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductForModal(null)}
          className="absolute top-4 right-4 z-20 p-2 bg-[#FFF8F0]/90 backdrop-blur-sm text-[#201612] hover:bg-[#201612] hover:text-[#FFF8F0] rounded-full transition-colors cursor-pointer shadow"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: Image with Subtle Scrim */}
          <div className="md:col-span-5 relative aspect-square md:aspect-auto bg-[#FAF3EA] min-h-[300px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#201612] text-[#FFF8F0] text-[10px] uppercase tracking-widest px-3 py-1 rounded font-medium shadow-sm">
                {product.badge}
              </span>
            )}

            {/* Wishlist Button floating over image */}
            <button
              onClick={handleToggleWishlist}
              className="absolute bottom-4 left-4 p-2.5 rounded-full bg-[#FFF8F0]/90 hover:bg-[#FFF8F0] text-[#201612] shadow-md transition-all cursor-pointer flex items-center gap-1.5 text-xs font-medium"
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-[#39251F]'}`}
              />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          {/* Right Column: Product Specs & Order Form */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#FFF8F0] max-h-[85vh] overflow-y-auto">
            <div>
              {/* Category, Stock & Weight */}
              <div className="flex items-center justify-between text-xs text-[#39251F]/60 mb-2">
                <span className="uppercase tracking-widest font-semibold">{product.category}</span>
                <div className="flex items-center gap-3">
                  {product.stock !== undefined && (
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        product.stock <= 5 ? 'text-amber-700' : 'text-emerald-700'
                      }`}
                    >
                      {product.stock <= 5 ? `Low Stock (${product.stock} left)` : `Hearth Fresh (${product.stock})`}
                    </span>
                  )}
                  {product.weight && <span className="font-mono">{product.weight}</span>}
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#201612] leading-tight mb-1">
                {product.name}
              </h2>
              <p className="font-serif text-sm italic text-[#C89558] mb-3">
                {product.frenchName}
              </p>

              {/* Price & Fermentation info */}
              <div className="flex items-center gap-4 mb-4">
                <span className="font-mono text-2xl font-bold text-[#201612] tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                {product.fermentationTime && (
                  <span className="flex items-center gap-1.5 text-xs text-[#39251F]/70 bg-[#FAF3EA] px-2.5 py-1 rounded border border-[#E9D8C5]">
                    <Clock className="w-3.5 h-3.5 text-[#C89558]" />
                    <span>{product.fermentationTime}</span>
                  </span>
                )}
                {product.ratings && (
                  <div className="flex items-center gap-1 text-xs text-[#C89558]">
                    <Star className="w-3.5 h-3.5 fill-[#C89558]" />
                    <span className="font-bold text-[#201612] font-mono">
                      {product.ratings.average || 5.0}
                    </span>
                    <span className="text-[#39251F]/60">({reviews.length || product.ratings.count || 1})</span>
                  </div>
                )}
              </div>

              {/* Tabs: Details vs Patron Reviews */}
              <div className="flex items-center gap-2 border-b border-[#E9D8C5] pb-2 mb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('details')}
                  className={`text-xs font-semibold pb-1 cursor-pointer transition-colors ${
                    activeTab === 'details'
                      ? 'text-[#201612] border-b-2 border-[#C89558]'
                      : 'text-[#39251F]/60 hover:text-[#201612]'
                  }`}
                >
                  Atelier Details
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className={`text-xs font-semibold pb-1 cursor-pointer transition-colors ${
                    activeTab === 'reviews'
                      ? 'text-[#201612] border-b-2 border-[#C89558]'
                      : 'text-[#39251F]/60 hover:text-[#201612]'
                  }`}
                >
                  Patron Reviews ({reviews.length})
                </button>
              </div>

              {activeTab === 'details' ? (
                <>
                  <p className="text-xs sm:text-sm text-[#39251F]/80 leading-relaxed mb-4">
                    {product.longDescription || product.description}
                  </p>

                  {/* Tasting Notes */}
                  {product.tastingNotes && product.tastingNotes.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-[11px] uppercase tracking-widest text-[#201612] font-bold mb-2">
                        Tasting Profile
                      </h4>
                      <div className="flex flex-wrap gap-1.5 text-xs text-[#39251F]/80">
                        {product.tastingNotes.map((note, idx) => (
                          <span
                            key={idx}
                            className="bg-[#FAF3EA] px-2.5 py-1 rounded border border-[#E9D8C5]/60 text-[11px]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ingredients & Allergens */}
                  <div className="space-y-2 mb-4 pt-3 border-t border-[#E9D8C5]/70 text-xs text-[#39251F]/80">
                    <p>
                      <strong className="text-[#201612]">Ingredients: </strong>
                      {Array.isArray(product.ingredients) ? product.ingredients.join(', ') : product.ingredients}.
                    </p>
                    {product.allergens && (
                      <div className="flex items-center gap-1.5 text-[#B78245] font-medium pt-0.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>Allergens: {Array.isArray(product.allergens) ? product.allergens.join(', ') : product.allergens}.</span>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                /* REVIEWS TAB */
                <div className="space-y-4 mb-4">
                  {/* Write a review */}
                  <form onSubmit={handleSubmitReview} className="p-3 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#201612]">Share Your Tasting Notes</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="p-0.5 cursor-pointer text-[#C89558]"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                star <= newRating ? 'fill-[#C89558]' : 'text-[#E9D8C5]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      rows={2}
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder={
                        user
                          ? 'Write about the honeycomb crumb, crust texture, or aroma...'
                          : 'Sign in to record your patron tasting review...'
                      }
                      className="w-full p-2 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />

                    <div className="flex justify-between items-center pt-1">
                      {reviewSuccess && (
                        <span className="text-xs text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Review recorded!</span>
                        </span>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmittingReview || !newComment.trim()}
                        className="px-4 py-1.5 ml-auto bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold rounded transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Send className="w-3 h-3 text-[#C89558]" />
                        <span>{isSubmittingReview ? 'Posting...' : 'Post Review'}</span>
                      </button>
                    </div>
                  </form>

                  {/* Existing Reviews List */}
                  {isLoadingReviews ? (
                    <div className="py-4 text-center text-xs text-[#39251F]/60">
                      Loading guest reviews...
                    </div>
                  ) : reviews.length === 0 ? (
                    <div className="py-6 text-center text-xs text-[#39251F]/60 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5]">
                      Be the first to review this morning creation!
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {reviews.map((rev) => (
                        <div key={rev._id} className="p-3 bg-[#FAF3EA] rounded-lg border border-[#E9D8C5]/60 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-[#201612]">{rev.userName}</span>
                            <div className="flex items-center gap-0.5 text-[#C89558]">
                              {[...Array(rev.rating)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-[#C89558]" />
                              ))}
                            </div>
                          </div>
                          <p className="text-[#39251F]/80 leading-relaxed">{rev.comment}</p>
                          <span className="text-[10px] text-[#39251F]/50 block mt-1">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quantity Selector & Add Button */}
            <div className="pt-3 border-t border-[#E9D8C5] flex items-center gap-3">
              <div className="flex items-center border border-[#E9D8C5] rounded bg-[#FAF3EA]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 hover:bg-[#E9D8C5]/50 text-[#39251F] transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1 text-sm font-mono font-medium text-[#201612]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5 hover:bg-[#E9D8C5]/50 text-[#39251F] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={addedSuccess || (product.stock !== undefined && product.stock <= 0)}
                className="flex-1 py-3.5 px-6 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {product.stock !== undefined && product.stock <= 0
                    ? 'Sold Out for Dawn Bake'
                    : addedSuccess
                    ? 'Added to Bag!'
                    : `Add to Bag · $${(product.price * quantity).toFixed(2)}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
