import React, { useState, useEffect } from 'react';
import {
  Shield,
  DollarSign,
  ShoppingBag,
  Users,
  AlertTriangle,
  Plus,
  Edit2,
  Trash2,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Flame,
  Truck,
  PackageCheck,
  TrendingUp,
  Tag,
  ArrowRight,
  Layers,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { analyticsApi, productApi, orderApi, categoryApi, authApi } from '../services/api';
import { Product, OrderDetails } from '../types/bakery';

export const AdminDashboardPage: React.FC = () => {
  const { user, isAdmin, setAuthModalMode, setIsAuthModalOpen } = useAuth();
  const { setNotificationMessage } = useCart();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories' | 'orders' | 'customers' | 'inventory'>('overview');

  // Dashboard Stats
  const [analytics, setAnalytics] = useState<any>(null);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false);

  // Products
  const [products, setProducts] = useState<Product[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [selectedProductCategory, setSelectedProductCategory] = useState('All');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productFormData, setProductFormData] = useState({
    name: '',
    frenchName: '',
    category: 'Croissants',
    price: 5.0,
    stock: 25,
    lowStockThreshold: 5,
    description: '',
    longDescription: '',
    image: '/src/assets/images/hero_artisan_croissant_1793284035531.jpg',
    badge: '',
    isBestseller: false,
    fermentationTime: '48 Hours',
    ingredients: '',
    allergens: '',
    tastingNotes: '',
  });

  // Categories
  const [categories, setCategories] = useState<any[]>([]);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDesc, setNewCategoryDesc] = useState('');

  // Orders
  const [orders, setOrders] = useState<OrderDetails[]>([]);
  const [orderFilterStatus, setOrderFilterStatus] = useState('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrderForStatus, setSelectedOrderForStatus] = useState<OrderDetails | null>(null);
  const [newStatus, setNewStatus] = useState<string>('Preparing');
  const [statusNote, setStatusNote] = useState('');

  // Customers
  const [customers, setCustomers] = useState<any[]>([]);

  useEffect(() => {
    if (isAdmin) {
      loadAllDashboardData();
    }
  }, [isAdmin]);

  const loadAllDashboardData = async () => {
    loadAnalytics();
    loadProducts();
    loadCategories();
    loadOrders();
    loadCustomers();
  };

  const loadAnalytics = async () => {
    setIsLoadingAnalytics(true);
    try {
      const res = await analyticsApi.getDashboardAnalytics();
      if (res.success) setAnalytics(res);
    } catch (err) {
      console.warn('Analytics load error:', err);
    } finally {
      setIsLoadingAnalytics(false);
    }
  };

  const loadProducts = async () => {
    try {
      const res = await productApi.getProducts();
      if (res.success && res.products) setProducts(res.products);
    } catch (err) {
      console.warn('Products load error:', err);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await categoryApi.getCategories();
      if (res.success && res.categories) setCategories(res.categories);
    } catch (err) {
      console.warn('Categories load error:', err);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await orderApi.getAllOrders();
      if (res.success && res.orders) setOrders(res.orders);
    } catch (err) {
      console.warn('Orders load error:', err);
    }
  };

  const loadCustomers = async () => {
    try {
      const res = await authApi.getCustomers();
      if (res.success && res.customers) setCustomers(res.customers);
    } catch (err) {
      console.warn('Customers load error:', err);
    }
  };

  // Product Actions
  const handleOpenProductModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod);
      setProductFormData({
        name: prod.name,
        frenchName: prod.frenchName || '',
        category: prod.category,
        price: prod.price,
        stock: prod.stock ?? 25,
        lowStockThreshold: prod.lowStockThreshold ?? 5,
        description: prod.description,
        longDescription: prod.longDescription || '',
        image: prod.image,
        badge: prod.badge || '',
        isBestseller: prod.isBestseller || false,
        fermentationTime: prod.fermentationTime || '48 Hours',
        ingredients: Array.isArray(prod.ingredients) ? prod.ingredients.join(', ') : '',
        allergens: Array.isArray(prod.allergens) ? prod.allergens.join(', ') : '',
        tastingNotes: Array.isArray(prod.tastingNotes) ? prod.tastingNotes.join(', ') : '',
      });
    } else {
      setEditingProduct(null);
      setProductFormData({
        name: '',
        frenchName: '',
        category: 'Croissants',
        price: 5.0,
        stock: 25,
        lowStockThreshold: 5,
        description: '',
        longDescription: '',
        image: '/src/assets/images/hero_artisan_croissant_1793284035531.jpg',
        badge: '',
        isBestseller: false,
        fermentationTime: '48 Hours',
        ingredients: '',
        allergens: '',
        tastingNotes: '',
      });
    }
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        const id = editingProduct._id || editingProduct.id;
        await productApi.updateProduct(id, productFormData);
        setNotificationMessage(`Product "${productFormData.name}" updated in catalog.`);
      } else {
        await productApi.createProduct(productFormData);
        setNotificationMessage(`New product "${productFormData.name}" added to hearth.`);
      }
      setIsProductModalOpen(false);
      loadProducts();
      loadAnalytics();
    } catch (err: any) {
      alert(err.message || 'Error saving product.');
    }
  };

  const handleDeleteProduct = async (prod: Product) => {
    const id = prod._id || prod.id;
    if (!window.confirm(`Are you certain you want to remove "${prod.name}" from the active bakery catalog?`)) {
      return;
    }
    try {
      await productApi.deleteProduct(id);
      setNotificationMessage(`Product "${prod.name}" removed.`);
      loadProducts();
      loadAnalytics();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleQuickRestock = async (prod: Product, addAmount: number) => {
    const id = prod._id || prod.id;
    const newStock = (prod.stock || 0) + addAmount;
    try {
      await productApi.updateProduct(id, { stock: newStock });
      setNotificationMessage(`Restocked ${prod.name} (+${addAmount}). Total stock: ${newStock}`);
      loadProducts();
      loadAnalytics();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Category Actions
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await categoryApi.createCategory({ name: newCategoryName, description: newCategoryDesc });
      setNotificationMessage(`Category "${newCategoryName}" created.`);
      setIsCategoryModalOpen(false);
      setNewCategoryName('');
      setNewCategoryDesc('');
      loadCategories();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteCategory = async (id: string, name: string) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await categoryApi.deleteCategory(id);
      setNotificationMessage(`Category removed.`);
      loadCategories();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Order Status Update
  const handleUpdateOrderStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForStatus) return;

    try {
      const id = selectedOrderForStatus._id || selectedOrderForStatus.orderNumber;
      await orderApi.updateOrderStatus(id, newStatus, statusNote);
      setNotificationMessage(`Order #${selectedOrderForStatus.orderNumber} status changed to ${newStatus}.`);
      setSelectedOrderForStatus(null);
      setStatusNote('');
      loadOrders();
      loadAnalytics();
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Non-admin fallback view
  if (!isAdmin) {
    return (
      <div className="py-24 bg-[#FFF8F0] min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#FAF3EA] rounded-2xl p-8 border border-[#E9D8C5] shadow-xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#201612] text-[#C89558] flex items-center justify-center mx-auto border-2 border-[#C89558]">
            <Shield className="w-8 h-8" />
          </div>
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
            Restricted Atelier Portal
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#201612]">
            Administrator Access Required
          </h2>
          <p className="text-xs text-[#39251F]/80 leading-relaxed">
            The LUMIÈRE management console requires verified administrator privileges.
            Please sign in with your atelier master baker credentials.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                setAuthModalMode('admin');
                setIsAuthModalOpen(true);
              }}
              className="w-full py-3 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shadow-md"
            >
              Sign In to Admin Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    if (selectedProductCategory !== 'All' && p.category !== selectedProductCategory) return false;
    if (productSearch.trim()) {
      const q = productSearch.toLowerCase();
      return p.name.toLowerCase().includes(q) || (p.frenchName && p.frenchName.toLowerCase().includes(q));
    }
    return true;
  });

  const filteredOrders = orders.filter((o) => {
    if (orderFilterStatus !== 'All' && o.orderStatus !== orderFilterStatus) return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="py-8 sm:py-12 bg-[#FFF8F0] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Atelier Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-[#201612] text-[#FFF8F0] rounded-2xl border border-[#39251F] shadow-lg mb-8">
          <div>
            <div className="flex items-center gap-2 text-[#C89558] text-xs uppercase font-mono tracking-widest font-bold">
              <Shield className="w-4 h-4" />
              <span>LUMIÈRE Atelier Management Console</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-[#FFF8F0] mt-1">
              Master Baker Julian
            </h1>
            <p className="text-xs text-[#FFF8F0]/70">
              Live MongoDB Session · Full-Stack Production Environment
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadAllDashboardData}
              className="px-4 py-2 bg-[#39251F] hover:bg-[#C89558] hover:text-[#201612] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Data</span>
            </button>
            <button
              onClick={() => handleOpenProductModal()}
              className="px-4 py-2 bg-[#C89558] hover:bg-[#B78245] text-[#201612] text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>New Bakery Item</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E9D8C5] pb-4 mb-8 overflow-x-auto">
          {[
            { key: 'overview', label: 'Analytics & KPIs', icon: TrendingUp },
            { key: 'products', label: `Products (${products.length})`, icon: ShoppingBag },
            { key: 'inventory', label: `Inventory & Stock`, icon: AlertTriangle },
            { key: 'orders', label: `Orders (${orders.length})`, icon: Clock },
            { key: 'categories', label: `Categories (${categories.length})`, icon: Layers },
            { key: 'customers', label: `Customers (${customers.length})`, icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#201612] text-[#FFF8F0] shadow-sm'
                    : 'text-[#39251F]/70 hover:bg-[#FAF3EA]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C89558]' : 'text-[#39251F]/60'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-5 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
                <div className="flex items-center justify-between text-xs text-[#39251F]/70 mb-2">
                  <span className="uppercase font-mono tracking-wider font-semibold">Total Revenue</span>
                  <DollarSign className="w-4 h-4 text-[#C89558]" />
                </div>
                <p className="font-serif text-3xl font-bold text-[#201612]">
                  ${analytics?.stats?.totalRevenue?.toFixed(2) || '0.00'}
                </p>
                <span className="text-[10px] text-emerald-800 font-medium">Verified customer sales</span>
              </div>

              <div className="p-5 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
                <div className="flex items-center justify-between text-xs text-[#39251F]/70 mb-2">
                  <span className="uppercase font-mono tracking-wider font-semibold">Total Orders</span>
                  <ShoppingBag className="w-4 h-4 text-[#C89558]" />
                </div>
                <p className="font-serif text-3xl font-bold text-[#201612]">
                  {analytics?.stats?.totalOrders || orders.length}
                </p>
                <span className="text-[10px] text-[#39251F]/60">Hearth batch entries</span>
              </div>

              <div className="p-5 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
                <div className="flex items-center justify-between text-xs text-[#39251F]/70 mb-2">
                  <span className="uppercase font-mono tracking-wider font-semibold">Patrons</span>
                  <Users className="w-4 h-4 text-[#C89558]" />
                </div>
                <p className="font-serif text-3xl font-bold text-[#201612]">
                  {analytics?.stats?.totalCustomers || customers.length}
                </p>
                <span className="text-[10px] text-[#39251F]/60">Registered patron accounts</span>
              </div>

              <div className="p-5 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
                <div className="flex items-center justify-between text-xs text-[#39251F]/70 mb-2">
                  <span className="uppercase font-mono tracking-wider font-semibold">Active Orders</span>
                  <Clock className="w-4 h-4 text-[#C89558]" />
                </div>
                <p className="font-serif text-3xl font-bold text-[#201612]">
                  {analytics?.stats?.pendingOrdersCount ?? orders.filter((o) => ['Pending', 'Confirmed', 'Preparing'].includes(o.orderStatus)).length}
                </p>
                <span className="text-[10px] text-[#C89558] font-bold">Needs preparation/dispatch</span>
              </div>

              <div className="p-5 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
                <div className="flex items-center justify-between text-xs text-[#39251F]/70 mb-2">
                  <span className="uppercase font-mono tracking-wider font-semibold">Low Stock Alerts</span>
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                </div>
                <p className="font-serif text-3xl font-bold text-[#201612]">
                  {products.filter((p) => (p.stock || 0) <= (p.lowStockThreshold || 5)).length}
                </p>
                <span className="text-[10px] text-amber-800 font-medium">Bake replenishment notice</span>
              </div>
            </div>

            {/* Visual Sales Chart (Lightweight CSS bar graph optimized for 4GB RAM) */}
            <div className="p-6 sm:p-8 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
                    Revenue Velocity
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#201612]">
                    Weekly Sales & Hearth Demand
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#39251F]/60">7-Day Aggregation</span>
              </div>

              <div className="grid grid-cols-7 gap-3 sm:gap-6 items-end h-48 pt-6 border-b border-[#E9D8C5]">
                {(analytics?.salesChart || [
                  { day: 'Mon', revenue: 210, orders: 8 },
                  { day: 'Tue', revenue: 280, orders: 12 },
                  { day: 'Wed', revenue: 340, orders: 15 },
                  { day: 'Thu', revenue: 290, orders: 11 },
                  { day: 'Fri', revenue: 450, orders: 20 },
                  { day: 'Sat', revenue: 580, orders: 26 },
                  { day: 'Sun', revenue: 490, orders: 22 },
                ]).map((item: any) => {
                  const maxRevenue = 600;
                  const heightPercent = Math.min(100, Math.max(15, (item.revenue / maxRevenue) * 100));

                  return (
                    <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end group">
                      <div className="text-[11px] font-mono font-bold text-[#201612] opacity-0 group-hover:opacity-100 transition-opacity">
                        ${item.revenue}
                      </div>
                      <div
                        className="w-full max-w-[48px] bg-[#201612] group-hover:bg-[#C89558] rounded-t-lg transition-all duration-300 relative shadow-sm"
                        style={{ height: `${heightPercent}%` }}
                      >
                        <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] font-mono text-[#FFF8F0]">
                          {item.orders}
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#39251F]">{item.day}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between pt-3 text-[11px] text-[#39251F]/60">
                <span>Numbers above bars reflect total customer orders for that day.</span>
                <span>Currency in EUR (€)</span>
              </div>
            </div>

            {/* Recent Orders Overview Table */}
            <div className="p-6 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-2xl font-bold text-[#201612]">
                  Recent Orders
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs text-[#C89558] hover:text-[#201612] font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>View All Orders</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#E9D8C5]/40 text-[#201612] uppercase font-mono text-[10px]">
                    <tr>
                      <th className="p-3">Order ID</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Payment</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9D8C5]/60">
                    {orders.slice(0, 5).map((ord) => (
                      <tr key={ord._id || ord.orderNumber} className="hover:bg-[#FFF8F0]">
                        <td className="p-3 font-mono font-bold text-[#201612]">
                          #{ord.orderNumber}
                        </td>
                        <td className="p-3">
                          <span className="font-medium text-[#201612] block">{ord.customerName}</span>
                          <span className="text-[#39251F]/60 text-[11px]">{ord.email}</span>
                        </td>
                        <td className="p-3 capitalize">{ord.fulfillmentType}</td>
                        <td className="p-3 font-mono font-bold text-[#201612]">
                          ${ord.total.toFixed(2)}
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                            {ord.paymentStatus}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C89558]/20 text-[#201612]">
                            {ord.orderStatus}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedOrderForStatus(ord);
                              setNewStatus(ord.orderStatus);
                            }}
                            className="text-xs text-[#C89558] hover:text-[#201612] font-semibold cursor-pointer"
                          >
                            Update
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. PRODUCTS MANAGEMENT TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search catalog products..."
                    className="w-full px-3.5 py-2 pl-9 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                  />
                  <Search className="w-4 h-4 text-[#39251F]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <select
                  value={selectedProductCategory}
                  onChange={(e) => setSelectedProductCategory(e.target.value)}
                  className="px-3 py-2 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none cursor-pointer"
                >
                  <option value="All">All Categories</option>
                  <option value="Croissants">Croissants</option>
                  <option value="Artisan Bread">Artisan Bread</option>
                  <option value="Cakes">Cakes</option>
                  <option value="Pastries">Pastries</option>
                </select>
              </div>

              <button
                onClick={() => handleOpenProductModal()}
                className="px-4 py-2.5 bg-[#201612] text-[#FFF8F0] text-xs font-semibold rounded-lg hover:bg-[#C89558] transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#E9D8C5]/40 text-[#201612] uppercase font-mono text-[10px]">
                    <tr>
                      <th className="p-3">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock Level</th>
                      <th className="p-3">Fermentation</th>
                      <th className="p-3">Bestseller</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9D8C5]/60">
                    {filteredProducts.map((p) => {
                      const isLow = (p.stock || 0) <= (p.lowStockThreshold || 5);
                      return (
                        <tr key={p._id || p.id} className="hover:bg-[#FFF8F0]">
                          <td className="p-3 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#E9D8C5] shrink-0 border border-[#E9D8C5]">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-serif font-bold text-sm text-[#201612]">{p.name}</p>
                              <p className="text-[11px] italic text-[#39251F]/60">{p.frenchName}</p>
                            </div>
                          </td>
                          <td className="p-3">{p.category}</td>
                          <td className="p-3 font-mono font-bold text-[#201612]">${p.price.toFixed(2)}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-semibold">{p.stock ?? 25} in hearth</span>
                              {isLow && (
                                <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-800">
                                  Low Stock
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-3 font-mono">{p.fermentationTime || '48h'}</td>
                          <td className="p-3">
                            {p.isBestseller ? (
                              <span className="text-[10px] uppercase font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                                Yes
                              </span>
                            ) : (
                              <span className="text-[10px] text-[#39251F]/50">No</span>
                            )}
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleOpenProductModal(p)}
                                className="p-1.5 text-[#39251F] hover:text-[#C89558] hover:bg-[#E9D8C5]/40 rounded transition-colors cursor-pointer"
                                title="Edit Product"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p)}
                                className="p-1.5 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                                title="Delete Product"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. INVENTORY & STOCK TAB */}
        {activeTab === 'inventory' && (
          <div className="space-y-6">
            <div className="p-6 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-[#201612] mb-1">
                Atelier Hearth Inventory Management
              </h3>
              <p className="text-xs text-[#39251F]/70 mb-6">
                Directly increment and decrement available morning batch inventory. When orders are placed, the server automatically decrements stock.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((p) => {
                  const stock = p.stock ?? 25;
                  const threshold = p.lowStockThreshold ?? 5;
                  const isLow = stock <= threshold;

                  return (
                    <div
                      key={p._id || p.id}
                      className={`p-4 rounded-xl border flex flex-col justify-between ${
                        isLow ? 'bg-rose-50/60 border-rose-300' : 'bg-[#FFF8F0] border-[#E9D8C5]'
                      }`}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-[#E9D8C5]">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-sm text-[#201612] leading-tight">
                            {p.name}
                          </h4>
                          <span className="text-[11px] text-[#39251F]/60 block">{p.category}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-mono text-base font-bold text-[#201612]">
                              {stock} units
                            </span>
                            {isLow && (
                              <span className="text-[9px] uppercase font-bold text-rose-800 bg-rose-100 px-1.5 py-0.5 rounded">
                                Critical Low
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 pt-2 border-t border-[#E9D8C5]/60 text-xs">
                        <span className="text-[10px] text-[#39251F]/60 font-semibold mr-1">Quick Restock:</span>
                        <button
                          onClick={() => handleQuickRestock(p, 10)}
                          className="px-2 py-1 bg-[#FAF3EA] hover:bg-[#201612] hover:text-[#FFF8F0] border border-[#E9D8C5] rounded font-mono font-semibold transition-colors cursor-pointer"
                        >
                          +10
                        </button>
                        <button
                          onClick={() => handleQuickRestock(p, 25)}
                          className="px-2 py-1 bg-[#FAF3EA] hover:bg-[#201612] hover:text-[#FFF8F0] border border-[#E9D8C5] rounded font-mono font-semibold transition-colors cursor-pointer"
                        >
                          +25
                        </button>
                        <button
                          onClick={() => handleQuickRestock(p, 50)}
                          className="px-2 py-1 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] rounded font-mono font-semibold transition-colors cursor-pointer"
                        >
                          +50
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 4. ORDERS MANAGEMENT TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search by Order # or Customer..."
                    className="w-full px-3.5 py-2 pl-9 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                  />
                  <Search className="w-4 h-4 text-[#39251F]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <select
                  value={orderFilterStatus}
                  onChange={(e) => setOrderFilterStatus(e.target.value)}
                  className="px-3 py-2 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#E9D8C5]/40 text-[#201612] uppercase font-mono text-[10px]">
                    <tr>
                      <th className="p-3">Order Number</th>
                      <th className="p-3">Customer & Contact</th>
                      <th className="p-3">Fulfillment</th>
                      <th className="p-3">Items</th>
                      <th className="p-3">Total</th>
                      <th className="p-3">Payment</th>
                      <th className="p-3">Order Status</th>
                      <th className="p-3 text-right">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9D8C5]/60">
                    {filteredOrders.map((ord) => (
                      <tr key={ord._id || ord.orderNumber} className="hover:bg-[#FFF8F0]">
                        <td className="p-3 font-mono font-bold text-[#201612]">
                          #{ord.orderNumber}
                        </td>
                        <td className="p-3">
                          <p className="font-bold text-[#201612]">{ord.customerName}</p>
                          <p className="text-[#39251F]/60 text-[11px]">{ord.email}</p>
                          <p className="text-[#39251F]/60 text-[11px]">{ord.phone}</p>
                        </td>
                        <td className="p-3">
                          <span className="capitalize block font-medium">{ord.fulfillmentType}</span>
                          <span className="text-[11px] text-[#39251F]/60">
                            {ord.fulfillmentType === 'pickup'
                              ? ord.pickupTime
                              : `${ord.shippingAddress?.street || ''}, ${ord.shippingAddress?.city || ''}`}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold">{ord.items?.length || 0} pastries</span>
                        </td>
                        <td className="p-3 font-mono font-bold text-[#201612]">
                          ${ord.total.toFixed(2)}
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                            {ord.paymentStatus}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#201612] text-[#FFF8F0]">
                            {ord.orderStatus}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedOrderForStatus(ord);
                              setNewStatus(ord.orderStatus);
                            }}
                            className="px-3 py-1 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] font-semibold rounded text-[11px] transition-colors cursor-pointer"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 5. CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-2xl font-bold text-[#201612]">
                Bakery Categories
              </h3>
              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="px-4 py-2 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((c) => (
                <div key={c._id || c.slug} className="p-5 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#201612] mb-1">{c.name}</h4>
                    <p className="text-xs text-[#39251F]/70 leading-relaxed mb-4">{c.description || 'Artisan collection'}</p>
                  </div>
                  <div className="pt-2 border-t border-[#E9D8C5] flex justify-between items-center text-xs">
                    <span className="font-mono text-[#39251F]/50">{c.slug}</span>
                    <button
                      onClick={() => handleDeleteCategory(c._id, c.name)}
                      className="text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] overflow-hidden shadow-sm">
            <div className="p-6 border-b border-[#E9D8C5]">
              <h3 className="font-serif text-2xl font-bold text-[#201612]">Registered Customers</h3>
              <p className="text-xs text-[#39251F]/70">Customer directory with aggregated order totals from MongoDB.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#E9D8C5]/40 text-[#201612] uppercase font-mono text-[10px]">
                  <tr>
                    <th className="p-3">Customer Name</th>
                    <th className="p-3">Email Address</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Orders Count</th>
                    <th className="p-3">Total Spend</th>
                    <th className="p-3">Joined Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9D8C5]/60">
                  {customers.map((c) => (
                    <tr key={c.id || c.email} className="hover:bg-[#FFF8F0]">
                      <td className="p-3 font-bold text-[#201612]">{c.name}</td>
                      <td className="p-3">{c.email}</td>
                      <td className="p-3 font-mono">{c.phone}</td>
                      <td className="p-3 font-mono font-semibold">{c.orderCount}</td>
                      <td className="p-3 font-mono font-bold text-[#201612]">
                        ${(c.totalSpent || 0).toFixed(2)}
                      </td>
                      <td className="p-3 text-[#39251F]/60">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal: Add / Edit Product */}
      {isProductModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
          onClick={() => setIsProductModalOpen(false)}
        >
          <div
            className="bg-[#FFF8F0] rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-[#E9D8C5] shadow-2xl relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsProductModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-[#39251F]/60 hover:text-[#201612] rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#201612] mb-1">
              {editingProduct ? 'Edit Bakery Item' : 'Add New Artisan Product'}
            </h3>
            <p className="text-xs text-[#39251F]/70 mb-6">
              Saved directly to the MongoDB product collection with real-time catalog syncing.
            </p>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={productFormData.name}
                    onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
                    placeholder="e.g. Normandy Butter Croissant"
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">French Name (Menu subtitle)</label>
                  <input
                    type="text"
                    value={productFormData.frenchName}
                    onChange={(e) => setProductFormData({ ...productFormData, frenchName: e.target.value })}
                    placeholder="Le Croissant Pur Beurre"
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">Category *</label>
                  <select
                    value={productFormData.category}
                    onChange={(e) => setProductFormData({ ...productFormData, category: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none"
                  >
                    <option value="Croissants">Croissants</option>
                    <option value="Artisan Bread">Artisan Bread</option>
                    <option value="Cakes">Cakes</option>
                    <option value="Pastries">Pastries</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">Price ($) *</label>
                  <input
                    type="number"
                    step="0.10"
                    required
                    value={productFormData.price}
                    onChange={(e) => setProductFormData({ ...productFormData, price: Number(e.target.value) })}
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">Hearth Stock Qty *</label>
                  <input
                    type="number"
                    required
                    value={productFormData.stock}
                    onChange={(e) => setProductFormData({ ...productFormData, stock: Number(e.target.value) })}
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Image Asset URL *</label>
                <input
                  type="text"
                  required
                  value={productFormData.image}
                  onChange={(e) => setProductFormData({ ...productFormData, image: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Short Description *</label>
                <textarea
                  rows={2}
                  required
                  value={productFormData.description}
                  onChange={(e) => setProductFormData({ ...productFormData, description: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">Ingredients (comma separated)</label>
                  <input
                    type="text"
                    value={productFormData.ingredients}
                    onChange={(e) => setProductFormData({ ...productFormData, ingredients: e.target.value })}
                    placeholder="T55 Flour, AOP Butter, Sea Salt"
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">Allergens (comma separated)</label>
                  <input
                    type="text"
                    value={productFormData.allergens}
                    onChange={(e) => setProductFormData({ ...productFormData, allergens: e.target.value })}
                    placeholder="Wheat / Gluten, Dairy"
                    className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs font-medium text-[#201612] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productFormData.isBestseller}
                    onChange={(e) => setProductFormData({ ...productFormData, isBestseller: e.target.checked })}
                    className="rounded text-[#C89558]"
                  />
                  <span>Highlight as Bestseller / Signature</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#E9D8C5]">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-2.5 bg-[#FAF3EA] text-[#201612] text-xs font-semibold rounded-lg hover:bg-[#E9D8C5]/50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
                >
                  Save Product to Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Update Order Status */}
      {selectedOrderForStatus && (
        <div
          className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedOrderForStatus(null)}
        >
          <div
            className="bg-[#FFF8F0] rounded-2xl max-w-md w-full p-6 border border-[#E9D8C5] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedOrderForStatus(null)}
              className="absolute top-4 right-4 p-1.5 text-[#39251F]/60 hover:text-[#201612] rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
              Dispatch Pipeline
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#201612] mt-0.5">
              Update Order #{selectedOrderForStatus.orderNumber}
            </h3>
            <p className="text-xs text-[#39251F]/70 mb-5">
              Customer: {selectedOrderForStatus.customerName} ({selectedOrderForStatus.email})
            </p>

            <form onSubmit={handleUpdateOrderStatus} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">
                  Change Milestone Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none"
                >
                  <option value="Pending">Pending (Received)</option>
                  <option value="Confirmed">Confirmed (Payment verified)</option>
                  <option value="Preparing">Preparing (Hearth baking)</option>
                  <option value="Out for delivery">Out for delivery (In courier crate)</option>
                  <option value="Delivered">Delivered (Handed to customer)</option>
                  <option value="Cancelled">Cancelled (Restore stock)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">
                  Log Note (visible on customer tracking timeline)
                </label>
                <input
                  type="text"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="e.g. Croissants freshly glazed out of oven #2"
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrderForStatus(null)}
                  className="px-4 py-2 bg-[#FAF3EA] text-[#201612] text-xs font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  Commit Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: New Category */}
      {isCategoryModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setIsCategoryModalOpen(false)}
        >
          <div
            className="bg-[#FFF8F0] rounded-2xl max-w-md w-full p-6 border border-[#E9D8C5] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl font-bold text-[#201612] mb-4">
              Add New Bakery Category
            </h3>
            <form onSubmit={handleCreateCategory} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="e.g. Seasonal Tarts"
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#201612] block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newCategoryDesc}
                  onChange={(e) => setNewCategoryDesc(e.target.value)}
                  placeholder="Seasonal butter sablé tarts..."
                  className="w-full p-2.5 bg-[#FAF3EA] border border-[#E9D8C5] rounded text-xs text-[#201612]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 bg-[#FAF3EA] rounded text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] rounded text-xs font-semibold uppercase tracking-wider"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
