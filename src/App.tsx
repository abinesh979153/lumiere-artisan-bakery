import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { RazorpayPaymentModal } from './components/RazorpayPaymentModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ContactPage } from './pages/ContactPage';
import { CustomerProfilePage } from './pages/CustomerProfilePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ProductCategory } from './types/bakery';
import { Check } from 'lucide-react';

export type AppPage = 'home' | 'menu' | 'story' | 'contact' | 'profile' | 'admin';

const AppContent: React.FC = () => {
  const [activePage, setActivePage] = useState<AppPage>('home');
  const [initialMenuCategory, setInitialMenuCategory] = useState<ProductCategory>('All');
  const { notificationMessage } = useCart();

  const handleSelectCategory = (cat: ProductCategory) => {
    setInitialMenuCategory(cat);
    setActivePage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: AppPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#39251F] selection:bg-[#C89558]/20 selection:text-[#201612]">
      {/* 1. Rotating Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Top Bar Contract Compliant Navbar */}
      <Navbar activePage={activePage} setActivePage={handleNavigate} />

      {/* Toast Notification Banner */}
      {notificationMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#201612] text-[#FFF8F0] px-4 py-3 rounded-xl shadow-2xl border border-[#C89558]/40 flex items-center gap-2.5 text-xs animate-fadeIn">
          <span className="w-5 h-5 rounded-full bg-[#C89558] text-[#201612] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span className="font-medium">{notificationMessage}</span>
        </div>
      )}

      {/* 3. Page Body */}
      <div className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={(p) => handleNavigate(p as AppPage)}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {activePage === 'menu' && (
          <MenuPage initialCategory={initialMenuCategory} />
        )}

        {activePage === 'story' && (
          <OurStoryPage onNavigateMenu={() => handleNavigate('menu')} />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'profile' && (
          <CustomerProfilePage onNavigateMenu={() => handleNavigate('menu')} />
        )}

        {activePage === 'admin' && (
          <AdminDashboardPage />
        )}
      </div>

      {/* 4. Global Footer */}
      <Footer onNavigate={(p) => handleNavigate(p as AppPage)} />

      {/* Global Interactive Drawers and Modals */}
      <CartDrawer />
      <ProductDetailModal />
      <CheckoutModal />
      <AuthModal />
      <RazorpayPaymentModal />
      <OrderTrackingModal />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
