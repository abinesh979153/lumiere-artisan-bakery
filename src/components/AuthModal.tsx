import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Phone, Shield, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    login,
    adminLogin,
    register,
  } = useAuth();

  const { setNotificationMessage, refreshCartFromBackend } = useCart();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (authModalMode === 'login') {
        const res = await login(email, password);
        if (res.success) {
          setNotificationMessage('Welcome back to LUMIÈRE.');
          await refreshCartFromBackend();
          setIsAuthModalOpen(false);
        } else {
          setError(res.message || 'Login failed.');
        }
      } else if (authModalMode === 'admin') {
        const res = await adminLogin(email, password);
        if (res.success) {
          setNotificationMessage('Administrator privileges verified.');
          setIsAuthModalOpen(false);
        } else {
          setError(res.message || 'Invalid administrator credentials.');
        }
      } else {
        const res = await register(name, email, password, phone);
        if (res.success) {
          setNotificationMessage('Account created. Welcome to LUMIÈRE.');
          await refreshCartFromBackend();
          setIsAuthModalOpen(false);
        } else {
          setError(res.message || 'Registration failed.');
        }
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div
      className="fixed inset-0 z-50 bg-[#201612]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div
        className="bg-[#FFF8F0] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#E9D8C5] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 text-[#39251F]/60 hover:text-[#201612] rounded-lg transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 bg-[#FAF3EA] border-b border-[#E9D8C5] text-center">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#C89558] font-bold">
            {authModalMode === 'admin' ? 'Atelier Administration' : 'Maison Lumière'}
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#201612] mt-0.5">
            {authModalMode === 'login' && 'Sign In to Your Account'}
            {authModalMode === 'register' && 'Create Your Patron Account'}
            {authModalMode === 'admin' && 'Administrator Portal'}
          </h3>
          <p className="text-xs text-[#39251F]/70 mt-1">
            {authModalMode === 'admin'
              ? 'Restricted access for bakery managers and master bakers'
              : 'Save deliveries, track artisan batches, and manage orders'}
          </p>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center justify-center gap-1 mt-4 p-1 bg-[#FFF8F0] rounded-lg border border-[#E9D8C5]">
            <button
              type="button"
              onClick={() => {
                setAuthModalMode('login');
                setError(null);
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                authModalMode === 'login'
                  ? 'bg-[#201612] text-[#FFF8F0] shadow-sm'
                  : 'text-[#39251F]/70 hover:text-[#201612]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthModalMode('register');
                setError(null);
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                authModalMode === 'register'
                  ? 'bg-[#201612] text-[#FFF8F0] shadow-sm'
                  : 'text-[#39251F]/70 hover:text-[#201612]'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthModalMode('admin');
                setError(null);
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer flex items-center justify-center gap-1 ${
                authModalMode === 'admin'
                  ? 'bg-[#201612] text-[#C89558] shadow-sm'
                  : 'text-[#39251F]/70 hover:text-[#201612]'
              }`}
            >
              <Shield className="w-3 h-3 text-[#C89558]" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {authModalMode === 'register' && (
            <div>
              <label className="text-xs font-medium text-[#201612] block mb-1">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Madeleine Laurent"
                  className="w-full px-3.5 py-2.5 pl-9 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                />
                <UserIcon className="w-4 h-4 text-[#39251F]/40 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-[#201612] block mb-1">
              Email Address *
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={authModalMode === 'admin' ? 'admin@lumiere.fr' : 'name@domain.com'}
                className="w-full px-3.5 py-2.5 pl-9 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
              />
              <Mail className="w-4 h-4 text-[#39251F]/40 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {authModalMode === 'register' && (
            <div>
              <label className="text-xs font-medium text-[#201612] block mb-1">
                Phone Number (optional)
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+33 6 12 34 56 78"
                  className="w-full px-3.5 py-2.5 pl-9 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                />
                <Phone className="w-4 h-4 text-[#39251F]/40 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-[#201612] block mb-1">
              Password *
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 pl-9 bg-[#FAF3EA] border border-[#E9D8C5] rounded-lg text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
              />
              <Lock className="w-4 h-4 text-[#39251F]/40 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-[#201612] hover:bg-[#39251F] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded-lg transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <span>
              {isLoading
                ? 'Authenticating...'
                : authModalMode === 'login'
                ? 'Sign In to Atelier'
                : authModalMode === 'admin'
                ? 'Access Admin Console'
                : 'Complete Registration'}
            </span>
            {!isLoading && <ArrowRight className="w-4 h-4 text-[#C89558]" />}
          </button>

        </form>
      </div>
    </div>
  );
};
