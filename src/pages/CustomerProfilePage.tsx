import React, { useState, useEffect } from 'react';
import { User, MapPin, Package, Heart, LogOut, Plus, Trash2, CheckCircle2, Clock, ShoppingBag, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { addressApi, orderApi, productApi } from '../services/api';
import { AddressItem, OrderDetails, Product } from '../types/bakery';

export const CustomerProfilePage: React.FC<{ onNavigateMenu: () => void }> = ({ onNavigateMenu }) => {
  const { user, logout, updateProfile, wishlist, toggleWishlist } = useAuth();
  const { setActiveOrderForTracking, setIsTrackingModalOpen, addToCart, setNotificationMessage } = useCart();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist' | 'settings'>('orders');

  // Profile fields
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);

  // Addresses
  const [addresses, setAddresses] = useState<AddressItem[]>([]);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: '',
    apartment: '',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    isDefault: true,
  });

  // Orders
  const [orders, setOrders] = useState<OrderDetails[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);

  // Wishlist products
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [isLoadingWishlist, setIsLoadingWishlist] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone || '');
      loadAddresses();
      loadOrders();
      loadWishlistProducts();
    }
  }, [user]);

  const loadAddresses = async () => {
    try {
      const res = await addressApi.getAddresses();
      if (res.success && res.addresses) setAddresses(res.addresses);
    } catch (err) {
      console.warn('Addresses load failed:', err);
    }
  };

  const loadOrders = async () => {
    setIsLoadingOrders(true);
    try {
      const res = await orderApi.getUserOrders();
      if (res.success && res.orders) setOrders(res.orders);
    } catch (err) {
      console.warn('Orders load failed:', err);
    } finally {
      setIsLoadingOrders(false);
    }
  };

  const loadWishlistProducts = async () => {
    setIsLoadingWishlist(true);
    try {
      const res = await productApi.getProducts();
      if (res.success && res.products) {
        const filtered = res.products.filter((p: Product) =>
          wishlist.includes(p._id || p.id)
        );
        setWishlistProducts(filtered);
      }
    } catch (err) {
      console.warn('Wishlist load failed:', err);
    } finally {
      setIsLoadingWishlist(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdatingProfile(true);
    setProfileMessage(null);
    const success = await updateProfile({ name, phone });
    setIsUpdatingProfile(false);
    if (success) {
      setProfileMessage('Profile details successfully updated.');
      setTimeout(() => setProfileMessage(null), 3500);
    }
  };

  const handleCreateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await addressApi.addAddress(newAddress);
      if (res.success) {
        setNotificationMessage('Delivery address added to address book.');
        setIsAddingAddress(false);
        loadAddresses();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to add address.');
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      await addressApi.deleteAddress(id);
      setNotificationMessage('Address deleted.');
      loadAddresses();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSetDefaultAddress = async (id: string) => {
    try {
      await addressApi.setDefaultAddress(id);
      setNotificationMessage('Default delivery address updated.');
      loadAddresses();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleTrackOrder = (order: OrderDetails) => {
    setActiveOrderForTracking(order);
    setIsTrackingModalOpen(true);
  };

  if (!user) return null;

  return (
    <div className="py-12 sm:py-16 bg-[#FFF8F0] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Hero Banner */}
        <div className="p-6 sm:p-8 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#201612] text-[#C89558] flex items-center justify-center font-serif text-2xl font-bold border-2 border-[#C89558]">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
                Maison Patron
              </span>
              <h1 className="font-serif text-3xl font-bold text-[#201612]">
                {user.name}
              </h1>
              <p className="text-xs text-[#39251F]/70">
                {user.email} {user.phone ? `· ${user.phone}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={logout}
              className="px-4 py-2 bg-[#FFF8F0] hover:bg-rose-50 text-[#39251F] hover:text-rose-700 text-xs font-semibold rounded-lg border border-[#E9D8C5] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E9D8C5] pb-4 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#201612] text-[#FFF8F0]'
                : 'text-[#39251F]/70 hover:bg-[#FAF3EA]'
            }`}
          >
            <Package className="w-4 h-4 text-[#C89558]" />
            <span>Order History ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'addresses'
                ? 'bg-[#201612] text-[#FFF8F0]'
                : 'text-[#39251F]/70 hover:bg-[#FAF3EA]'
            }`}
          >
            <MapPin className="w-4 h-4 text-[#C89558]" />
            <span>Address Book ({addresses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'wishlist'
                ? 'bg-[#201612] text-[#FFF8F0]'
                : 'text-[#39251F]/70 hover:bg-[#FAF3EA]'
            }`}
          >
            <Heart className="w-4 h-4 text-[#C89558]" />
            <span>Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-[#201612] text-[#FFF8F0]'
                : 'text-[#39251F]/70 hover:bg-[#FAF3EA]'
            }`}
          >
            <User className="w-4 h-4 text-[#C89558]" />
            <span>Profile Settings</span>
          </button>
        </div>

        {/* Tab 1: Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {isLoadingOrders ? (
              <div className="p-12 text-center text-xs text-[#39251F]/60">
                Loading order history from hearth archive...
              </div>
            ) : orders.length === 0 ? (
              <div className="p-12 text-center bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5]">
                <Package className="w-10 h-10 text-[#C89558] mx-auto mb-3" />
                <h3 className="font-serif text-xl font-bold text-[#201612]">No previous orders</h3>
                <p className="text-xs text-[#39251F]/70 mt-1 mb-6">
                  You haven't placed any orders with this account yet.
                </p>
                <button
                  onClick={onNavigateMenu}
                  className="px-6 py-2.5 bg-[#201612] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-[#C89558] transition-colors cursor-pointer"
                >
                  Explore Bakery Menu
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order._id || order.orderNumber}
                  className="p-6 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-serif text-xl font-bold text-[#201612]">
                        #{order.orderNumber}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          order.orderStatus === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.orderStatus === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-[#C89558]/20 text-[#201612]'
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </div>

                    <p className="text-xs text-[#39251F]/70">
                      Placed on {new Date(order.createdAt || Date.now()).toLocaleDateString()} · {order.items?.length || 0} items
                    </p>
                    <p className="text-xs text-[#39251F]/80 mt-1">
                      {order.fulfillmentType === 'delivery'
                        ? `Delivery to: ${order.shippingAddress?.street || 'Provided address'}, ${order.shippingAddress?.city || 'Paris'}`
                        : `Courtyard Pickup: ${order.pickupTime || 'Morning Window'}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-end md:self-auto">
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-[#39251F]/60 block uppercase">Total Paid</span>
                      <span className="font-mono text-lg font-bold text-[#201612]">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleTrackOrder(order)}
                      className="px-4 py-2 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#C89558]" />
                      <span>Track Status</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Addresses */}
        {activeTab === 'addresses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-2xl font-bold text-[#201612]">
                Saved Delivery Addresses
              </h2>
              <button
                onClick={() => setIsAddingAddress(!isAddingAddress)}
                className="px-4 py-2 bg-[#201612] text-[#FFF8F0] text-xs font-semibold rounded-lg hover:bg-[#C89558] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isAddingAddress ? 'Cancel' : 'Add New Address'}</span>
              </button>
            </div>

            {isAddingAddress && (
              <form onSubmit={handleCreateAddress} className="p-6 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] space-y-4 animate-fadeIn">
                <h4 className="font-serif text-lg font-bold text-[#201612]">New Address Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">Recipient Name *</label>
                    <input
                      type="text"
                      required
                      value={newAddress.fullName}
                      onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium text-[#201612] block mb-1">Street Address *</label>
                    <input
                      type="text"
                      required
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      placeholder="e.g. 14 Rue Saint-Honoré"
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">Apt / Floor</label>
                    <input
                      type="text"
                      value={newAddress.apartment}
                      onChange={(e) => setNewAddress({ ...newAddress, apartment: e.target.value })}
                      placeholder="Apt 2B"
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">Postal Code *</label>
                    <input
                      type="text"
                      required
                      value={newAddress.postalCode}
                      onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">Country</label>
                    <input
                      type="text"
                      disabled
                      value="France"
                      className="w-full p-2.5 bg-[#E9D8C5]/30 border border-[#E9D8C5] rounded text-xs text-[#201612]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  Save Address
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <div
                  key={addr._id}
                  className={`p-5 rounded-2xl border transition-all ${
                    addr.isDefault
                      ? 'bg-[#FAF3EA] border-[#C89558] shadow-sm'
                      : 'bg-[#FFF8F0] border-[#E9D8C5]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="font-serif text-lg font-bold text-[#201612] block">
                        {addr.fullName}
                      </span>
                      <span className="text-xs text-[#39251F]/70">{addr.phone}</span>
                    </div>
                    {addr.isDefault && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#C89558] text-[#201612] px-2 py-0.5 rounded">
                        Default
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#39251F]/80 leading-relaxed mb-4">
                    {addr.street} {addr.apartment ? `(${addr.apartment})` : ''}
                    <br />
                    {addr.postalCode} {addr.city}, {addr.country}
                  </p>

                  <div className="flex items-center gap-2 pt-2 border-t border-[#E9D8C5]/60 text-xs">
                    {!addr.isDefault && (
                      <button
                        onClick={() => handleSetDefaultAddress(addr._id)}
                        className="text-[#C89558] hover:text-[#201612] font-semibold cursor-pointer"
                      >
                        Set as Default
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteAddress(addr._id)}
                      className="text-rose-600 hover:text-rose-800 ml-auto flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Wishlist */}
        {activeTab === 'wishlist' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#201612]">
              Your Saved Pastries & Breads
            </h2>

            {wishlistProducts.length === 0 ? (
              <div className="p-12 text-center bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5]">
                <Heart className="w-10 h-10 text-[#C89558] mx-auto mb-3" />
                <h3 className="font-serif text-xl font-bold text-[#201612]">Your wishlist is empty</h3>
                <p className="text-xs text-[#39251F]/70 mt-1 mb-6">
                  Save your favorite artisan croissants and sourdoughs to order easily anytime.
                </p>
                <button
                  onClick={onNavigateMenu}
                  className="px-6 py-2.5 bg-[#201612] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-[#C89558] transition-colors cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistProducts.map((p) => (
                  <div
                    key={p._id || p.id}
                    className="p-4 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm flex flex-col justify-between"
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-[#E9D8C5]">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>

                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#201612]">{p.name}</h4>
                      <p className="text-xs italic text-[#39251F]/60 mb-2">{p.frenchName}</p>
                      <span className="font-mono text-base font-bold text-[#201612]">
                        ${p.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#E9D8C5]">
                      <button
                        onClick={() => addToCart(p, 1)}
                        className="flex-1 py-2 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                      <button
                        onClick={async () => {
                          await toggleWishlist(p._id || p.id);
                          loadWishlistProducts();
                        }}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                        title="Remove from Wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Profile Settings */}
        {activeTab === 'settings' && (
          <div className="max-w-xl bg-[#FAF3EA] rounded-2xl p-6 sm:p-8 border border-[#E9D8C5] shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#201612] mb-1">
              Account Preferences
            </h2>
            <p className="text-xs text-[#39251F]/70 mb-6">
              Update your contact details for ordering notifications and invoices.
            </p>

            {profileMessage && (
              <div className="p-3 mb-4 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{profileMessage}</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Email Address</label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full p-2.5 bg-[#E9D8C5]/30 border border-[#E9D8C5] rounded text-xs text-[#39251F]/60"
                />
                <span className="text-[10px] text-[#39251F]/50 mt-1 block">Email cannot be changed directly.</span>
              </div>

              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Contact Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+33 6 12 34 56 78"
                  className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                />
              </div>

              <button
                type="submit"
                disabled={isUpdatingProfile}
                className="px-6 py-2.5 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                {isUpdatingProfile ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
