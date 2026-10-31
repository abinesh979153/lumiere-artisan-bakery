import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ShoppingBag, Truck, Store, AlertCircle, Printer, ArrowRight, CreditCard, Banknote, MapPin, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderApi, addressApi } from '../services/api';
import { AddressItem, OrderDetails } from '../types/bakery';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    subtotal,
    deliveryFee,
    isCheckoutOpen,
    setIsCheckoutOpen,
    clearCart,
    lastCompletedOrder,
    setLastCompletedOrder,
    setActiveOrderForPayment,
    setIsPaymentModalOpen,
    setActiveOrderForTracking,
    setIsTrackingModalOpen,
  } = useCart();

  const { user } = useAuth();

  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Paris');
  const [postalCode, setPostalCode] = useState('75001');
  const [pickupTime, setPickupTime] = useState('Today at 10:30 AM');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Saved addresses
  const [savedAddresses, setSavedAddresses] = useState<AddressItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');

  useEffect(() => {
    if (user) {
      if (!customerName) setCustomerName(user.name);
      if (!email) setEmail(user.email);
      if (!phone && user.phone) setPhone(user.phone);

      // Load saved addresses
      addressApi.getAddresses().then((res) => {
        if (res.success && res.addresses?.length > 0) {
          setSavedAddresses(res.addresses);
          const defaultAddr = res.addresses.find((a: AddressItem) => a.isDefault) || res.addresses[0];
          if (defaultAddr) {
            setSelectedAddressId(defaultAddr._id);
            setAddress(defaultAddr.street);
            setCity(defaultAddr.city);
            setPostalCode(defaultAddr.postalCode);
            if (defaultAddr.phone) setPhone(defaultAddr.phone);
          }
        }
      }).catch(() => {});
    }
  }, [user, isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const effectiveDeliveryFee = fulfillmentType === 'pickup' ? 0 : deliveryFee;
  const total = subtotal + effectiveDeliveryFee;

  const handleSelectSavedAddress = (addrId: string) => {
    setSelectedAddressId(addrId);
    const addr = savedAddresses.find((a) => a._id === addrId);
    if (addr) {
      setAddress(addr.street);
      setCity(addr.city);
      setPostalCode(addr.postalCode);
      if (addr.phone) setPhone(addr.phone);
    }
  };

  const validateForm = () => {
    if (!customerName.trim()) return 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.trim().length < 6) {
      return 'Please enter a valid contact phone number.';
    }
    if (fulfillmentType === 'delivery' && !address.trim()) {
      return 'Please provide a street address for boutique courier delivery.';
    }
    return null;
  };

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      // 1. Prepare server-side order payload
      const orderPayload = {
        customerName: customerName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        fulfillmentType,
        pickupTime: fulfillmentType === 'pickup' ? pickupTime : undefined,
        shippingAddress: fulfillmentType === 'delivery' ? {
          street: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          country: 'France',
        } : undefined,
        items: cart.map((item) => ({
          productId: item.product._id || item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          specialInstructions: item.specialInstructions || '',
        })),
        paymentMethod,
      };

      // 2. Call real backend API - verified on MongoDB with inventory decrement!
      const res = await orderApi.createOrder(orderPayload);

      if (res.success && res.order) {
        clearCart();
        setIsSubmitting(false);

        if (paymentMethod === 'razorpay') {
          // Open Razorpay Test Mode checkout
          setIsCheckoutOpen(false);
          setActiveOrderForPayment(res.order);
          setIsPaymentModalOpen(true);
        } else {
          // Cash on delivery: display confirmation receipt
          setLastCompletedOrder(res.order);
        }
      } else {
        setError(res.message || 'Could not place order. Please review your cart.');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during order processing.');
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setLastCompletedOrder(null);
  };

  const handleTrackCreatedOrder = (ord: OrderDetails) => {
    handleClose();
    setActiveOrderForTracking(ord);
    setIsTrackingModalOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="relative bg-[#FFF8F0] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E9D8C5] my-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E9D8C5] bg-[#FAF3EA] flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#201612]">
              {lastCompletedOrder ? 'Order Confirmed' : 'Complete Your Order'}
            </h3>
            <p className="text-xs text-[#39251F]/70">
              {lastCompletedOrder
                ? 'Your artisan bake is being prepared in our atelier'
                : 'LUMIÈRE Atelier Saint-Honoré · Handcrafted Fresh'}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 text-[#39251F]/70 hover:text-[#201612] rounded-lg transition-colors cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Confirmation Screen */}
        {lastCompletedOrder ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
                Order Receipt
              </span>
              <h4 className="font-serif text-3xl font-bold text-[#201612] mt-1">
                #{lastCompletedOrder.orderNumber}
              </h4>
              <p className="text-xs text-[#39251F]/70 mt-1">
                A verified receipt has been stored in MongoDB for <strong>{lastCompletedOrder.email}</strong>
              </p>
            </div>

            {/* Order Details Card */}
            <div className="bg-[#FAF3EA] rounded-xl p-5 border border-[#E9D8C5] space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-[#E9D8C5]/60">
                <span className="text-[#39251F]/70">Recipient</span>
                <span className="font-semibold text-[#201612]">{lastCompletedOrder.customerName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E9D8C5]/60">
                <span className="text-[#39251F]/70">Fulfillment Method</span>
                <span className="font-semibold text-[#201612] capitalize">
                  {lastCompletedOrder.fulfillmentType === 'pickup'
                    ? `Courtyard Pickup (${lastCompletedOrder.pickupTime || 'Morning Window'})`
                    : `Boutique Courier to ${lastCompletedOrder.shippingAddress?.street || lastCompletedOrder.address}`}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E9D8C5]/60">
                <span className="text-[#39251F]/70">Payment</span>
                <span className="font-semibold text-[#201612] uppercase font-mono">
                  {lastCompletedOrder.paymentMethod === 'razorpay' ? 'Razorpay Verified' : 'Cash on Delivery (Pending)'}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#39251F]/70">Current Status</span>
                <span className="font-bold text-[#C89558]">{lastCompletedOrder.orderStatus}</span>
              </div>
            </div>

            {/* Itemized summary */}
            <div className="space-y-2 text-xs">
              <h5 className="font-bold text-[#201612] uppercase tracking-wider text-[11px]">
                Items In Batch ({lastCompletedOrder.items?.length || 0})
              </h5>
              <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
                {lastCompletedOrder.items?.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-[#39251F]">
                    <span>
                      {item.quantity}× {item.name || item.product?.name}
                    </span>
                    <span className="font-mono tabular-nums font-medium">
                      ${((item.price || item.product?.price || 0) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#E9D8C5] flex justify-between font-bold text-sm text-[#201612]">
                <span>Total Amount</span>
                <span className="font-mono text-base tabular-nums">
                  ${lastCompletedOrder.total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => handleTrackCreatedOrder(lastCompletedOrder)}
                className="flex-1 py-3 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <Clock className="w-4 h-4 text-[#C89558]" />
                <span>Track Live Order</span>
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-3 bg-[#FAF3EA] hover:bg-[#E9D8C5]/50 text-[#201612] text-xs font-semibold rounded-lg border border-[#E9D8C5] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#C89558]" />
                <span>Print</span>
              </button>
            </div>
          </div>
        ) : (
          /* Order Form */
          <form onSubmit={handleCompleteOrder} className="p-6 sm:p-8 space-y-5">
            {/* Fulfillment Type Toggle */}
            <div>
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#201612] block mb-2">
                Fulfillment Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillmentType('pickup')}
                  className={`p-3.5 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                    fulfillmentType === 'pickup'
                      ? 'bg-[#201612] text-[#FFF8F0] border-[#201612] shadow-sm'
                      : 'bg-[#FAF3EA] text-[#39251F] border-[#E9D8C5] hover:bg-[#E9D8C5]/40'
                  }`}
                >
                  <Store className="w-4 h-4 text-[#C89558]" />
                  <span>Courtyard Pickup (Free)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillmentType('delivery')}
                  className={`p-3.5 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                    fulfillmentType === 'delivery'
                      ? 'bg-[#201612] text-[#FFF8F0] border-[#201612] shadow-sm'
                      : 'bg-[#FAF3EA] text-[#39251F] border-[#E9D8C5] hover:bg-[#E9D8C5]/40'
                  }`}
                >
                  <Truck className="w-4 h-4 text-[#C89558]" />
                  <span>Boutique Courier</span>
                </button>
              </div>
            </div>

            {/* Saved Address Book Selector if logged in */}
            {fulfillmentType === 'delivery' && savedAddresses.length > 0 && (
              <div className="p-3 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5]">
                <label className="text-[11px] font-bold text-[#201612] flex items-center gap-1.5 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C89558]" />
                  <span>Select from Saved Address Book:</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr._id}
                      type="button"
                      onClick={() => handleSelectSavedAddress(addr._id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border text-left transition-all ${
                        selectedAddressId === addr._id
                          ? 'bg-[#201612] text-[#FFF8F0] border-[#201612]'
                          : 'bg-[#FFF8F0] text-[#39251F] border-[#E9D8C5]'
                      }`}
                    >
                      {addr.street}, {addr.city}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Contact Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Madeleine Laurent"
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. madeleine@domain.com"
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-[#201612] block mb-1">
                Phone Number (for dispatch notifications) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+33 6 12 34 56 78"
                className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
              />
            </div>

            {/* Conditional Pickup or Delivery Options */}
            {fulfillmentType === 'pickup' ? (
              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">
                  Select Pickup Time Window
                </label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                >
                  <option value="Today at 08:30 AM">Today at 08:30 AM (Warm out of hearth)</option>
                  <option value="Today at 10:30 AM">Today at 10:30 AM (Morning batch)</option>
                  <option value="Today at 02:00 PM">Today at 02:00 PM (Afternoon tea)</option>
                  <option value="Tomorrow at 07:30 AM">Tomorrow at 07:30 AM (Dawn dispatch)</option>
                </select>
                <p className="text-[11px] text-[#39251F]/60 mt-1">
                  Collection address: 14 Rue Saint-Honoré, Paris (Express collection window).
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">
                    Delivery Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address, building, floor/apartment"
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">Postal Code *</label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Payment Method Selector */}
            <div>
              <label className="text-[11px] uppercase tracking-wider font-bold text-[#201612] block mb-2">
                Payment Method
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    paymentMethod === 'razorpay'
                      ? 'bg-[#201612] text-[#FFF8F0] border-[#201612] shadow-sm'
                      : 'bg-[#FAF3EA] text-[#39251F] border-[#E9D8C5] hover:bg-[#E9D8C5]/40'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#C89558]" />
                  <span>Razorpay (Test Mode)</span>
                  <span className="text-[9px] font-mono text-[#C89558]">Card / UPI / NetBanking</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'bg-[#201612] text-[#FFF8F0] border-[#201612] shadow-sm'
                      : 'bg-[#FAF3EA] text-[#39251F] border-[#E9D8C5] hover:bg-[#E9D8C5]/40'
                  }`}
                >
                  <Banknote className="w-4 h-4 text-[#C89558]" />
                  <span>Pay on Pickup / Delivery</span>
                  <span className="text-[9px] font-mono text-[#39251F]/60">Cash or Physical Card</span>
                </button>
              </div>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            {/* Pricing Summary */}
            <div className="p-4 bg-[#FAF3EA] rounded-xl border border-[#E9D8C5] space-y-1.5 text-xs">
              <div className="flex justify-between text-[#39251F]">
                <span>Items Subtotal</span>
                <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#39251F]">
                <span>Fulfillment Fee</span>
                <span className="font-mono tabular-nums">
                  {effectiveDeliveryFee === 0 ? 'Complimentary' : `$${effectiveDeliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#201612] pt-2 border-t border-[#E9D8C5]">
                <span>Total Amount Due</span>
                <span className="font-mono text-base tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="w-full py-4 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <span>
                {isSubmitting
                  ? 'Verifying with Atelier...'
                  : paymentMethod === 'razorpay'
                  ? `Proceed to Razorpay Checkout · $${total.toFixed(2)}`
                  : `Confirm Order with Cash/Card · $${total.toFixed(2)}`}
              </span>
              <ArrowRight className="w-4 h-4 text-[#C89558]" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
