# LUMIÈRE — Artisan Bakery (Full-Stack E-Commerce Platform)

> A production-grade, full-stack luxury artisan bakery web application featuring high-touch French patisserie editorial design, genuine MongoDB persistence, role-based JWT authentication, server-verified order pipeline, and test-mode Razorpay payment processing.

---

## 🥖 Architecture Overview

```
├── backend/
│   ├── config/              # MongoDB connection & Razorpay sandbox configuration
│   │   ├── db.js            # Mongoose ODM with automatic memory fallback
│   │   └── razorpay.js      # Razorpay client & HMAC-SHA256 signature verifier
│   ├── controllers/         # REST API business logic controllers
│   │   ├── addressController.js
│   │   ├── analyticsController.js
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── categoryController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── productController.js
│   │   └── reviewController.js
│   ├── middleware/          # Security, auth guards & error handling
│   │   ├── auth.js          # JWT verification & RBAC ('customer', 'admin')
│   │   ├── errorHandler.js  # Centralized error handler with dev/prod stack traces
│   │   └── rateLimiter.js   # IP-based rate limiting (apiLimiter, authLimiter)
│   ├── models/              # Mongoose schemas with validation and compound indexes
│   │   ├── Address.js
│   │   ├── Admin.js
│   │   ├── Cart.js
│   │   ├── Category.js
│   │   ├── Order.js
│   │   ├── Payment.js
│   │   ├── Product.js
│   │   ├── Review.js
│   │   └── User.js
│   ├── routes/              # Express REST routes mounted at /api/*
│   ├── utils/
│   │   ├── generateToken.js # JWT token generator (HS256)
│   │   └── seedData.js      # Auto-seeder for categories, 12 products, demo accounts
│   ├── validators/          # Server-side input validation
│   └── server.js            # Express application with Helmet & CORS
├── src/
│   ├── components/          # Reusable React components (Atelier UI, Modals, Bestsellers)
│   │   ├── AuthModal.tsx             # Login, Register & Admin portal modal
│   │   ├── CartDrawer.tsx            # Sliding cart drawer with subtotal calculations
│   │   ├── CheckoutModal.tsx         # Delivery/Pickup checkout with address book
│   │   ├── OrderTrackingModal.tsx    # Live order timeline tracker by order number & email
│   │   ├── ProductDetailModal.tsx    # Details, tasting notes, reviews & wishlist
│   │   └── RazorpayPaymentModal.tsx  # Secure test-mode checkout & HMAC verification
│   ├── context/
│   │   ├── AuthContext.tsx           # Global customer & admin session management
│   │   └── CartContext.tsx           # Cart state, persistent storage & API synchronization
│   ├── pages/
│   │   ├── AdminDashboardPage.tsx    # Full analytics KPIs, product CRUD, inventory & orders
│   │   ├── CustomerProfilePage.tsx   # Order history, address book & wishlist
│   │   ├── HomePage.tsx              # Cinematic 3D hero, bestsellers, craft & courtyard
│   │   ├── MenuPage.tsx              # Interactive catalog with filters, stock & search
│   │   ├── OurStoryPage.tsx          # 14-year levain heritage, stone mills & hearth
│   │   └── ContactPage.tsx           # Paris flagship address, map, hours & inquiry
│   ├── services/
│   │   └── api.ts                    # Axios API client with bearer token injection
│   └── types/
│       └── bakery.ts                 # Full TypeScript interfaces for bakery domain
├── server.ts                # Production-ready entry point mounting Express API + Vite
├── package.json
└── vite.config.ts
```

---

## 🔐 Demo Account Setup

Demo administrator and customer accounts are created only when the corresponding
environment variables are configured.

Set unique local passwords in your private `.env` file:

- `ADMIN_SEED_PASSWORD`
- `CUSTOMER_SEED_PASSWORD`

Never commit `.env` or share real credentials in the repository.
## 1. Atelier Administrator
- **Email**: `admin@lumiere.fr`
- **Password**: `AdminLumiere2026!`
- **Role**: `admin`
- **Permissions**: Full access to analytics KPIs, product catalog CRUD, order pipeline updates, restock controls, and customer management.

### 2. Demo Customer (Patron)
- **Email**: `julien@lumiere.fr`
- **Password**: `CustomerPass2026!`
- **Role**: `customer`
- **Features**: Past order history, address book management, wishlist persistence, and review submissions.

### 3. Sample Order Tracking
- **Order Number**: `LUM-1084`
- **Email**: `celeste.vane@artisan.fr`
- **Status**: Live delivery milestones (`Confirmed` -> `Preparing` -> `Delivered`).

*(The Auth Modal and Order Tracking Modal also contain one-click demo autofill buttons for immediate testing).*

---

## 💳 Razorpay Test Mode Payment

This application utilizes **Razorpay Sandbox Test Mode** only:
- **Never marks orders as paid without backend verification.**
- When placing an order, the backend generates an official Razorpay order with server-calculated totals.
- Upon test payment completion (supporting Card, UPI, Netbanking simulation), the backend recalculates and verifies the `HMAC-SHA256` cryptographic signature (`razorpay_order_id + "|" + razorpay_payment_id` signed with `RAZORPAY_KEY_SECRET`).
- Orders are only transitioned to `paid` status if the cryptographic signature matches.

---

## 🛡️ Security & Inventory Enforcement

- **Server-Side Price Validation**: Client prices and subtotals are completely ignored. Every item's unit price is resolved directly from the MongoDB `Product` collection.
- **Stock Guard**: Orders cannot be placed if item quantities exceed real-time inventory. Stock is automatically decremented upon checkout.
- **Role-Based Access Control**: Sensitive routes (`/api/admin/*`, `POST/PUT/DELETE /api/products`, `PUT /api/orders/:id/status`) require an authenticated Administrator JWT.
- **Rate Limiting**: `express-rate-limit` protects against brute-force authentication and API abuse.
- **Headers & CORS**: Secured via `helmet` and strict cross-origin policies.

---

## 🚀 Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   Verify `.env` has:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/lumiere_db
   JWT_SECRET=lumiere_artisan_jwt_secret_super_secure_key_2026
   JWT_EXPIRE=7d
   RAZORPAY_KEY_ID=rzp_test_LumiereDemoKeyId99
   RAZORPAY_KEY_SECRET=rzp_test_LumiereSecretKeyMock99
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser. Both the React SPA frontend and Express `/api/*` endpoints run concurrently on port 3000.
