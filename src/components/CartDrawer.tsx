import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
    deliveryFee,
    freeShippingThreshold,
    amountUntilFreeShipping,
    isFreeShipping,
    setIsCheckoutOpen,
  } = useCart();

  const [bakerNote, setBakerNote] = useState('');
  const [isNoteOpen, setIsNoteOpen] = useState(false);

  if (!isCartOpen) return null;

  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsCartOpen(false)}
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className="w-screen max-w-md bg-[#FFF8F0] shadow-2xl flex flex-col border-l border-[#E9D8C5]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E9D8C5] bg-[#FAF3EA] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#C89558]" />
              <h2 className="font-serif text-xl font-semibold text-[#201612]">
                Your Bakery Bag
              </h2>
              <span className="font-mono text-xs bg-[#201612] text-[#FFF8F0] px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-[#39251F]/70 hover:text-[#201612] rounded-lg transition-colors cursor-pointer"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Threshold Progress Bar */}
          <div className="px-6 py-3.5 bg-[#FAF3EA]/70 border-b border-[#E9D8C5] text-xs">
            {isFreeShipping ? (
              <div className="flex items-center gap-2 text-emerald-800 font-medium">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>You've unlocked <strong>Complimentary Boutique Delivery</strong>!</span>
              </div>
            ) : (
              <div>
                <p className="text-[#39251F] mb-1.5">
                  Add <strong className="text-[#201612]">${amountUntilFreeShipping.toFixed(2)}</strong> more for complimentary delivery.
                </p>
                <div className="w-full h-1.5 bg-[#E9D8C5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C89558] rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#FAF3EA] border border-[#E9D8C5] flex items-center justify-center text-[#C89558] mb-4">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#201612] mb-1">
                  Your bag is currently empty
                </h3>
                <p className="text-xs text-[#39251F]/70 max-w-xs mb-6">
                  Explore our oven-warm morning croissants, hearth sourdoughs, and artisan patisserie.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-[#201612] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-[#C89558] transition-colors cursor-pointer"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-4 rounded-xl bg-[#FAF3EA]/80 border border-[#E9D8C5] flex gap-4 group"
                >
                  {/* Item Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#E9D8C5]/50 border border-[#E9D8C5]">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-sm font-semibold text-[#201612] leading-tight">
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] text-[#39251F]/60 italic font-serif">
                            {item.product.frenchName}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#39251F]/50 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          aria-label={`Remove ${item.product.name} from cart`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#E9D8C5] rounded bg-[#FFF8F0]">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-[#E9D8C5]/40 text-[#39251F] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-mono font-medium text-[#201612]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-[#E9D8C5]/40 text-[#39251F] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total line item price */}
                      <span className="font-mono text-xs font-bold text-[#201612] tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Note to Head Baker accordion */}
            {cart.length > 0 && (
              <div className="pt-2">
                <button
                  onClick={() => setIsNoteOpen(!isNoteOpen)}
                  className="text-xs text-[#C89558] hover:text-[#201612] font-medium flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>{isNoteOpen ? 'Hide Baker Note' : '+ Add special note or slicing request'}</span>
                </button>
                {isNoteOpen && (
                  <textarea
                    value={bakerNote}
                    onChange={(e) => setBakerNote(e.target.value)}
                    placeholder="E.g., Please slice country sourdough thick; pack croissants in separate gift sleeves..."
                    rows={2}
                    className="w-full mt-2 p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#39251F] placeholder-[#39251F]/40 focus:outline-none focus:border-[#C89558]"
                  />
                )}
              </div>
            )}
          </div>

          {/* Footer & Checkout Call-to-Action */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#E9D8C5] bg-[#FAF3EA] space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#39251F]">
                  <span>Subtotal</span>
                  <span className="font-mono font-medium text-[#201612] tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-[#39251F]">
                  <span>Estimated Delivery</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-700 font-semibold">Complimentary</span>
                    ) : (
                      `$${deliveryFee.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#201612] pt-2 border-t border-[#E9D8C5]">
                  <span>Total Due</span>
                  <span className="font-mono text-base tabular-nums">
                    ${(subtotal + deliveryFee).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full py-4 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-sm transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-md group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#C89558] group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#39251F]/60 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C89558]" />
                <span>Baked fresh on order day · No advance chemical preservatives</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
