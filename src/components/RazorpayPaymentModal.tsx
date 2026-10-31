import React from 'react';
import { X, Lock, AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const RazorpayPaymentModal: React.FC = () => {
  const {
    activeOrderForPayment,
    setActiveOrderForPayment,
    isPaymentModalOpen,
    setIsPaymentModalOpen,
  } = useCart();

  if (!isPaymentModalOpen || !activeOrderForPayment) return null;

  const order = activeOrderForPayment;

  const handleClose = () => {
    setIsPaymentModalOpen(false);
    setActiveOrderForPayment(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#201612]/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="bg-[#FFF8F0] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#E9D8C5]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="p-6 bg-[#201612] text-[#FFF8F0] border-b border-[#39251F] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C89558]/20 border border-[#C89558]/40 flex items-center justify-center text-[#C89558]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">
                Secure Checkout
              </h2>
              <p className="text-[11px] text-[#FFF8F0]/70">
                Payment integration pending
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close payment window"
            className="p-1.5 text-[#FFF8F0]/70 hover:text-[#FFF8F0] rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="p-4 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5] flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
                Order Reference
              </p>
              <p className="font-serif text-base font-bold text-[#201612]">
                #{order.orderNumber}
              </p>
              <p className="text-xs text-[#39251F]/60">
                {order.items?.length || 0} items · {order.fulfillmentType}
              </p>
            </div>

            <div className="text-right">
              <p className="text-[10px] uppercase font-mono text-[#39251F]/60 font-semibold">
                Amount
              </p>
              <p className="font-mono text-2xl font-bold text-[#201612]">
                ${Number(order.total).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <div className="flex items-center gap-2 text-amber-900 mb-2">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-semibold text-sm">
                Online Payment Temporarily Unavailable
              </h3>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              The payment gateway integration is being prepared.
              No payment has been processed, and this order has not
              been marked as paid.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-full py-3.5 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
