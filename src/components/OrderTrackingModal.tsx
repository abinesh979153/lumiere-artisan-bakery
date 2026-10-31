import React, { useState } from 'react';
import { X, Search, CheckCircle2, Clock, Flame, Truck, PackageCheck, AlertCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { orderApi } from '../services/api';
import { OrderDetails } from '../types/bakery';

const ORDER_STEPS = [
  { key: 'Pending', label: 'Order Received', desc: 'Awaiting atelier review', icon: Clock },
  { key: 'Confirmed', label: 'Confirmed & Paid', desc: 'Recipe queued for bake', icon: CheckCircle2 },
  { key: 'Preparing', label: 'Baking in Hearth', desc: 'Crafted in volcanic oven', icon: Flame },
  { key: 'Out for delivery', label: 'Out for Delivery', desc: 'With temperature courier', icon: Truck },
  { key: 'Delivered', label: 'Delivered / Ready', desc: 'Warm in your hands', icon: PackageCheck },
];

export const OrderTrackingModal: React.FC = () => {
  const {
    isTrackingModalOpen,
    setIsTrackingModalOpen,
    activeOrderForTracking,
    setActiveOrderForTracking,
  } = useCart();

  const [lookupNumber, setLookupNumber] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  if (!isTrackingModalOpen) return null;

  const currentOrder: OrderDetails | null = activeOrderForTracking;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    setIsSearching(true);

    try {
      const res = await orderApi.trackOrder(lookupNumber, lookupEmail);
      if (res.success && res.order) {
        setActiveOrderForTracking(res.order);
      } else {
        setSearchError('No matching order found for this order number and email.');
      }
    } catch (err: any) {
      setSearchError(err.message || 'Order lookup failed.');
    } finally {
      setIsSearching(false);
    }
  };

  const getStepIndex = (status: string) => {
    if (status === 'Cancelled') return -1;
    return ORDER_STEPS.findIndex((s) => s.key.toLowerCase() === status.toLowerCase());
  };

  const currentStepIndex = currentOrder ? getStepIndex(currentOrder.orderStatus) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      onClick={() => setIsTrackingModalOpen(false)}
    >
      <div
        className="bg-[#FFF8F0] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E9D8C5] relative my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#FAF3EA] border-b border-[#E9D8C5] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
              Atelier Dispatch Monitor
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#201612] mt-0.5">
              Live Order Tracking
            </h3>
          </div>
          <button
            onClick={() => setIsTrackingModalOpen(false)}
            className="p-1.5 text-[#39251F]/60 hover:text-[#201612] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Lookup Bar if no order or want to find another */}
          <form onSubmit={handleLookup} className="p-4 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5] space-y-3">
            <span className="text-xs font-bold text-[#201612] block">
              Look Up Order by Number & Email
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={lookupNumber}
                onChange={(e) => setLookupNumber(e.target.value)}
                placeholder="Order Number (e.g. LUM-1084)"
                className="w-full px-3 py-2 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
              />
              <input
                type="email"
                required
                value={lookupEmail}
                onChange={(e) => setLookupEmail(e.target.value)}
                placeholder="Account Email (e.g. julien@lumiere.fr)"
                className="w-full px-3 py-2 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between pt-1 gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={isSearching}
                  className="px-5 py-2 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold rounded transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Search className="w-3.5 h-3.5 text-[#C89558]" />
                  <span>{isSearching ? 'Locating...' : 'Track Order'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLookupNumber('LUM-1084');
                    setLookupEmail('celeste.vane@artisan.fr');
                  }}
                  className="text-[11px] text-[#C89558] hover:underline cursor-pointer font-medium"
                >
                  Fill Demo: LUM-1084
                </button>
              </div>
              {searchError && (
                <span className="text-xs text-rose-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {searchError}
                </span>
              )}
            </div>
          </form>

          {/* Active Order Details */}
          {currentOrder && (
            <div className="space-y-6 pt-2">
              {/* Order Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#201612] text-[#FFF8F0] rounded-xl">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#C89558] tracking-widest font-bold">
                    Order Confirmation
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-[#FFF8F0]">
                    #{currentOrder.orderNumber}
                  </h4>
                  <p className="text-xs text-[#FFF8F0]/70">
                    Recipient: {currentOrder.customerName} ({currentOrder.email})
                  </p>
                </div>
                <div className="sm:text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      currentOrder.orderStatus === 'Delivered'
                        ? 'bg-emerald-800 text-emerald-100'
                        : currentOrder.orderStatus === 'Cancelled'
                        ? 'bg-rose-900 text-rose-100'
                        : 'bg-[#C89558] text-[#201612]'
                    }`}
                  >
                    {currentOrder.orderStatus}
                  </span>
                  <p className="text-xs font-mono text-[#FFF8F0]/80 mt-1">
                    Total: ${currentOrder.total.toFixed(2)} ({currentOrder.paymentStatus.toUpperCase()})
                  </p>
                </div>
              </div>

              {/* Status Stepper */}
              {currentOrder.orderStatus === 'Cancelled' ? (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-center text-xs text-rose-800">
                  <p className="font-bold text-sm mb-1">This order was cancelled</p>
                  <p>All reserved bakery inventory has been restored to the hearth atelier.</p>
                </div>
              ) : (
                <div className="p-5 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5]">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#201612] mb-4">
                    Preparation Milestones
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {ORDER_STEPS.map((step, idx) => {
                      const Icon = step.icon;
                      const isComplete = currentStepIndex >= idx;
                      const isCurrent = currentStepIndex === idx;

                      return (
                        <div
                          key={step.key}
                          className={`p-3 rounded-lg border flex flex-col items-center text-center transition-all ${
                            isCurrent
                              ? 'bg-[#201612] text-[#FFF8F0] border-[#201612] shadow-sm'
                              : isComplete
                              ? 'bg-[#E9D8C5]/50 text-[#201612] border-[#C89558]/50'
                              : 'bg-[#FFF8F0] text-[#39251F]/40 border-[#E9D8C5]/50'
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center mb-1.5 ${
                              isCurrent
                                ? 'bg-[#C89558] text-[#201612]'
                                : isComplete
                                ? 'bg-[#201612] text-[#FFF8F0]'
                                : 'bg-[#E9D8C5]/40 text-[#39251F]/40'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-[11px] font-bold leading-tight">{step.label}</span>
                          <span
                            className={`text-[9px] mt-0.5 leading-tight ${
                              isCurrent ? 'text-[#C89558]' : 'text-[#39251F]/60'
                            }`}
                          >
                            {step.desc}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Status Log / History */}
              {currentOrder.statusHistory && currentOrder.statusHistory.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#201612]">
                    Atelier Activity Log
                  </h5>
                  <div className="space-y-1.5 text-xs">
                    {currentOrder.statusHistory.map((h, i) => (
                      <div
                        key={i}
                        className="p-2.5 bg-[#FAF3EA] rounded-lg border border-[#E9D8C5]/60 flex items-center justify-between text-[#39251F]"
                      >
                        <span className="font-semibold text-[#201612]">
                          {h.status} {h.note ? `— ${h.note}` : ''}
                        </span>
                        <span className="font-mono text-[10px] text-[#39251F]/60">
                          {new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="p-4 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5] space-y-2 text-xs">
                <h5 className="font-bold text-[#201612] uppercase tracking-wider text-[11px]">
                  Batch Contents ({currentOrder.items?.length || 0})
                </h5>
                <div className="space-y-2">
                  {currentOrder.items?.map((item: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between py-1 border-b border-[#E9D8C5]/50 last:border-0">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-3.5 h-3.5 text-[#C89558]" />
                        <span>
                          <strong>{item.quantity}×</strong> {item.name || item.product?.name}
                        </span>
                      </div>
                      <span className="font-mono font-semibold text-[#201612]">
                        ${((item.price || item.product?.price || 0) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
