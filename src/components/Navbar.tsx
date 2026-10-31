import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, ArrowUpRight, User, Shield, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  activePage: 'home' | 'menu' | 'story' | 'contact' | 'profile' | 'admin';
  setActivePage: (page: 'home' | 'menu' | 'story' | 'contact' | 'profile' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const { totalItems, subtotal, setIsCartOpen, setIsTrackingModalOpen } = useCart();
  const { user, isAuthenticated, isAdmin, setAuthModalMode, setIsAuthModalOpen } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: 'home' | 'menu' | 'story' | 'contact' | 'profile' | 'admin') => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthAction = () => {
    if (isAuthenticated) {
      handleNavClick('profile');
    } else {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF8F0]/95 backdrop-blur-md shadow-sm border-b border-[#E9D8C5]'
          : 'bg-[#FFF8F0] border-b border-[#E9D8C5]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer"
        >
          <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] font-medium text-[#201612] group-hover:text-[#C89558] transition-colors whitespace-nowrap shrink-0 block">
            LUMIÈRE
          </span>
          <span className="text-[9px] uppercase tracking-[0.35em] text-[#39251F]/60 font-sans block -mt-1">
            Artisan Boulangerie
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider">
          <button
            onClick={() => handleNavClick('home')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 relative cursor-pointer ${
              activePage === 'home'
                ? 'text-[#201612]'
                : 'text-[#39251F]/70 hover:text-[#201612]'
            }`}
          >
            Home
            {activePage === 'home' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89558]" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('menu')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 relative cursor-pointer ${
              activePage === 'menu'
                ? 'text-[#201612]'
                : 'text-[#39251F]/70 hover:text-[#201612]'
            }`}
          >
            Menu & Shop
            {activePage === 'menu' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89558]" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('story')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 relative cursor-pointer ${
              activePage === 'story'
                ? 'text-[#201612]'
                : 'text-[#39251F]/70 hover:text-[#201612]'
            }`}
          >
            Our Story & Craft
            {activePage === 'story' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89558]" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 relative cursor-pointer ${
              activePage === 'contact'
                ? 'text-[#201612]'
                : 'text-[#39251F]/70 hover:text-[#201612]'
            }`}
          >
            Visit & Contact
            {activePage === 'contact' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89558]" />
            )}
          </button>

          {/* Quick Track order link */}
          <button
            onClick={() => setIsTrackingModalOpen(true)}
            className="whitespace-nowrap shrink-0 text-[#39251F]/70 hover:text-[#201612] transition-colors py-1 cursor-pointer"
          >
            Track Order
          </button>

          {/* Admin Atelier link if authenticated as admin */}
          {isAdmin && (
            <button
              onClick={() => handleNavClick('admin')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 relative cursor-pointer flex items-center gap-1.5 ${
                activePage === 'admin'
                  ? 'text-[#C89558] font-bold'
                  : 'text-[#C89558] hover:text-[#201612]'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-[#C89558]" />
              <span>Admin Atelier</span>
              {activePage === 'admin' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C89558]" />
              )}
            </button>
          )}
        </nav>

        {/* Zone 3: Actions (User Profile, Cart & Mobile Toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* User Sign In / Profile Button */}
          <button
            onClick={handleAuthAction}
            className={`p-2.5 rounded-lg border transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold ${
              isAuthenticated
                ? 'bg-[#FAF3EA] text-[#201612] border-[#E9D8C5] hover:border-[#C89558]'
                : 'bg-transparent text-[#39251F] border-[#E9D8C5] hover:bg-[#FAF3EA]'
            }`}
            title={isAuthenticated ? `Signed in as ${user?.name}` : 'Sign in to your patron account'}
          >
            {isAdmin ? (
              <Shield className="w-4 h-4 text-[#C89558]" />
            ) : (
              <User className="w-4 h-4 text-[#C89558]" />
            )}
            <span className="hidden sm:inline">
              {isAuthenticated ? (user?.name?.split(' ')[0] || 'Account') : 'Sign In'}
            </span>
          </button>

          {/* Shopping Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2.5 bg-[#201612] text-[#FFF8F0] rounded-lg hover:bg-[#39251F] active:scale-[0.98] transition-all cursor-pointer shadow-sm group"
            aria-label={`View cart with ${totalItems} items`}
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-[#C89558] group-hover:scale-110 transition-transform" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C89558] text-[#201612] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="hidden sm:inline text-xs font-medium tracking-wide">
              {totalItems === 0 ? 'Bag Empty' : `$${subtotal.toFixed(2)}`}
            </span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#201612] hover:bg-[#E9D8C5]/40 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF8F0] border-b border-[#E9D8C5] px-6 py-6 animate-fadeIn shadow-lg">
          <nav className="flex flex-col gap-3 text-sm font-semibold">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left py-2 px-3 rounded-lg flex items-center justify-between ${
                activePage === 'home'
                  ? 'bg-[#E9D8C5]/50 text-[#201612]'
                  : 'text-[#39251F] hover:bg-[#E9D8C5]/20'
              }`}
            >
              <span>Home</span>
              <ArrowUpRight className="w-4 h-4 text-[#C89558]" />
            </button>

            <button
              onClick={() => handleNavClick('menu')}
              className={`text-left py-2 px-3 rounded-lg flex items-center justify-between ${
                activePage === 'menu'
                  ? 'bg-[#E9D8C5]/50 text-[#201612]'
                  : 'text-[#39251F] hover:bg-[#E9D8C5]/20'
              }`}
            >
              <span>Menu & Shop</span>
              <ArrowUpRight className="w-4 h-4 text-[#C89558]" />
            </button>

            <button
              onClick={() => handleNavClick('story')}
              className={`text-left py-2 px-3 rounded-lg flex items-center justify-between ${
                activePage === 'story'
                  ? 'bg-[#E9D8C5]/50 text-[#201612]'
                  : 'text-[#39251F] hover:bg-[#E9D8C5]/20'
              }`}
            >
              <span>Our Story & Craft</span>
              <ArrowUpRight className="w-4 h-4 text-[#C89558]" />
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`text-left py-2 px-3 rounded-lg flex items-center justify-between ${
                activePage === 'contact'
                  ? 'bg-[#E9D8C5]/50 text-[#201612]'
                  : 'text-[#39251F] hover:bg-[#E9D8C5]/20'
              }`}
            >
              <span>Visit & Contact</span>
              <ArrowUpRight className="w-4 h-4 text-[#C89558]" />
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsTrackingModalOpen(true);
              }}
              className="text-left py-2 px-3 rounded-lg flex items-center justify-between text-[#39251F] hover:bg-[#E9D8C5]/20"
            >
              <span>Track Live Order</span>
              <Search className="w-4 h-4 text-[#C89558]" />
            </button>

            {isAuthenticated ? (
              <button
                onClick={() => handleNavClick('profile')}
                className={`text-left py-2 px-3 rounded-lg flex items-center justify-between ${
                  activePage === 'profile'
                    ? 'bg-[#E9D8C5]/50 text-[#201612]'
                    : 'text-[#39251F] hover:bg-[#E9D8C5]/20'
                }`}
              >
                <span>My Patron Profile ({user?.name})</span>
                <User className="w-4 h-4 text-[#C89558]" />
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setAuthModalMode('login');
                  setIsAuthModalOpen(true);
                }}
                className="text-left py-2 px-3 rounded-lg flex items-center justify-between text-[#39251F] hover:bg-[#E9D8C5]/20"
              >
                <span>Sign In / Register</span>
                <User className="w-4 h-4 text-[#C89558]" />
              </button>
            )}

            {isAdmin && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`text-left py-2 px-3 rounded-lg flex items-center justify-between text-[#C89558] ${
                  activePage === 'admin'
                    ? 'bg-[#201612] text-[#C89558]'
                    : 'hover:bg-[#201612]/10'
                }`}
              >
                <span>Admin Atelier Console</span>
                <Shield className="w-4 h-4 text-[#C89558]" />
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
