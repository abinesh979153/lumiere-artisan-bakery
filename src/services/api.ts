import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('lumiere_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Clean error extraction
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);

// Auth API
export const authApi = {
  register: async (data: { name: string; email: string; password: string; phone?: string }) => {
    const res = await apiClient.post('/auth/register', data);
    return res.data;
  },
  login: async (data: { email: string; password: string }) => {
    const res = await apiClient.post('/auth/login', data);
    return res.data;
  },
  adminLogin: async (data: { email: string; password: string }) => {
    const res = await apiClient.post('/auth/admin/login', data);
    return res.data;
  },
  getMe: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },
  updateProfile: async (data: { name?: string; phone?: string }) => {
    const res = await apiClient.put('/auth/profile', data);
    return res.data;
  },
  toggleWishlist: async (productId: string) => {
    const res = await apiClient.post(`/auth/wishlist/${productId}`);
    return res.data;
  },
  getCustomers: async () => {
    const res = await apiClient.get('/auth/admin/customers');
    return res.data;
  },
};

// Products API
export const productApi = {
  getProducts: async (params?: {
    category?: string;
    search?: string;
    bestseller?: boolean;
    sort?: string;
    inStock?: boolean;
    limit?: number;
  }) => {
    const res = await apiClient.get('/products', { params });
    return res.data;
  },
  getProductById: async (id: string) => {
    const res = await apiClient.get(`/products/${id}`);
    return res.data;
  },
  createProduct: async (data: any) => {
    const res = await apiClient.post('/products', data);
    return res.data;
  },
  updateProduct: async (id: string, data: any) => {
    const res = await apiClient.put(`/products/${id}`, data);
    return res.data;
  },
  deleteProduct: async (id: string) => {
    const res = await apiClient.delete(`/products/${id}`);
    return res.data;
  },
  getLowStock: async () => {
    const res = await apiClient.get('/products/admin/low-stock');
    return res.data;
  },
};

// Categories API
export const categoryApi = {
  getCategories: async () => {
    const res = await apiClient.get('/categories');
    return res.data;
  },
  createCategory: async (data: { name: string; description?: string; image?: string; order?: number }) => {
    const res = await apiClient.post('/categories', data);
    return res.data;
  },
  updateCategory: async (id: string, data: any) => {
    const res = await apiClient.put(`/categories/${id}`, data);
    return res.data;
  },
  deleteCategory: async (id: string) => {
    const res = await apiClient.delete(`/categories/${id}`);
    return res.data;
  },
};

// Cart API (DB Persisted)
export const cartApi = {
  getCart: async () => {
    const res = await apiClient.get('/cart');
    return res.data;
  },
  addToCart: async (productId: string, quantity: number = 1, specialInstructions?: string) => {
    const res = await apiClient.post('/cart', { productId, quantity, specialInstructions });
    return res.data;
  },
  updateCartItem: async (itemId: string, quantity: number, specialInstructions?: string) => {
    const res = await apiClient.put(`/cart/${itemId}`, { quantity, specialInstructions });
    return res.data;
  },
  removeFromCart: async (itemId: string) => {
    const res = await apiClient.delete(`/cart/${itemId}`);
    return res.data;
  },
  clearCart: async () => {
    const res = await apiClient.delete('/cart');
    return res.data;
  },
  syncCart: async (items: Array<{ productId: string; quantity: number; specialInstructions?: string }>) => {
    const res = await apiClient.post('/cart/sync', { items });
    return res.data;
  },
};

// Order API
export const orderApi = {
  createOrder: async (orderData: {
    customerName: string;
    email: string;
    phone: string;
    fulfillmentType: 'pickup' | 'delivery';
    pickupTime?: string;
    shippingAddress?: {
      street: string;
      apartment?: string;
      city: string;
      state?: string;
      postalCode: string;
      country?: string;
    };
    items: Array<{
      productId: string;
      quantity: number;
      specialInstructions?: string;
    }>;
    paymentMethod: 'razorpay' | 'cod';
  }) => {
    const res = await apiClient.post('/orders', orderData);
    return res.data;
  },
  getUserOrders: async () => {
    const res = await apiClient.get('/orders/my-orders');
    return res.data;
  },
  getOrderById: async (id: string) => {
    const res = await apiClient.get(`/orders/${id}`);
    return res.data;
  },
  trackOrder: async (orderNumber: string, email: string) => {
    const res = await apiClient.post('/orders/track', { orderNumber, email });
    return res.data;
  },
  getAllOrders: async (params?: { status?: string; search?: string; limit?: number }) => {
    const res = await apiClient.get('/orders', { params });
    return res.data;
  },
  updateOrderStatus: async (id: string, status: string, note?: string) => {
    const res = await apiClient.put(`/orders/${id}/status`, { status, note });
    return res.data;
  },
  cancelOrder: async (id: string) => {
    const res = await apiClient.put(`/orders/${id}/cancel`);
    return res.data;
  },
};

// Payment API (Razorpay Test Mode)
export const paymentApi = {
  getPublicKey: async () => {
    const res = await apiClient.get('/payment/key');
    return res.data;
  },
  createRazorpayOrder: async (orderId: string) => {
    const res = await apiClient.post('/payment/create-order', { orderId });
    return res.data;
  },
  verifyPayment: async (data: {
    orderId: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) => {
    const res = await apiClient.post('/payment/verify', data);
    return res.data;
  },
  reportFailure: async (data: { orderId: string; razorpayOrderId?: string; errorDescription?: string }) => {
    const res = await apiClient.post('/payment/failure', data);
    return res.data;
  },
};

// Address API
export const addressApi = {
  getAddresses: async () => {
    const res = await apiClient.get('/addresses');
    return res.data;
  },
  addAddress: async (data: {
    fullName: string;
    phone: string;
    street: string;
    apartment?: string;
    city: string;
    state?: string;
    postalCode: string;
    country?: string;
    isDefault?: boolean;
  }) => {
    const res = await apiClient.post('/addresses', data);
    return res.data;
  },
  updateAddress: async (id: string, data: any) => {
    const res = await apiClient.put(`/addresses/${id}`, data);
    return res.data;
  },
  deleteAddress: async (id: string) => {
    const res = await apiClient.delete(`/addresses/${id}`);
    return res.data;
  },
  setDefaultAddress: async (id: string) => {
    const res = await apiClient.put(`/addresses/${id}/default`);
    return res.data;
  },
};

// Reviews API
export const reviewApi = {
  getProductReviews: async (productId: string) => {
    const res = await apiClient.get(`/reviews/product/${productId}`);
    return res.data;
  },
  addReview: async (data: { productId: string; rating: number; comment: string }) => {
    const res = await apiClient.post('/reviews', data);
    return res.data;
  },
  deleteReview: async (id: string) => {
    const res = await apiClient.delete(`/reviews/${id}`);
    return res.data;
  },
};

// Analytics API
export const analyticsApi = {
  getDashboardAnalytics: async () => {
    const res = await apiClient.get('/analytics/dashboard');
    return res.data;
  },
};
