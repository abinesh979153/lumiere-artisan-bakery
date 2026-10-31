import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types/bakery';
import { authApi } from '../services/api';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  adminLogin: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateProfile: (data: { name?: string; phone?: string }) => Promise<boolean>;
  wishlist: string[];
  toggleWishlist: (productId: string) => Promise<boolean>;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register' | 'admin';
  setAuthModalMode: (mode: 'login' | 'register' | 'admin') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('lumiere_token'));
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'admin'>('login');

  // Verify session on mount
  useEffect(() => {
    const fetchCurrentUser = async () => {
      const storedToken = localStorage.getItem('lumiere_token');
      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const data = await authApi.getMe();
        if (data.success && data.user) {
          setUser(data.user);
          if (Array.isArray(data.user.wishlist)) {
            setWishlist(data.user.wishlist.map((item: any) => (typeof item === 'string' ? item : item._id || item.id)));
          }
        } else {
          // Token invalid
          localStorage.removeItem('lumiere_token');
          setToken(null);
          setUser(null);
        }
      } catch {
        localStorage.removeItem('lumiere_token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCurrentUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const data = await authApi.login({ email, password });
      if (data.success && data.token) {
        localStorage.setItem('lumiere_token', data.token);
        setToken(data.token);
        setUser(data.user);
        if (Array.isArray(data.user.wishlist)) {
          setWishlist(data.user.wishlist);
        }
        setIsAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, message: data.message || 'Login failed.' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Login failed.' };
    }
  };

  const adminLogin = async (email: string, password: string) => {
    try {
      const data = await authApi.adminLogin({ email, password });
      if (data.success && data.token) {
        localStorage.setItem('lumiere_token', data.token);
        setToken(data.token);
        setUser(data.user);
        setIsAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, message: data.message || 'Admin login failed.' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Admin login failed.' };
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string) => {
    try {
      const data = await authApi.register({ name, email, password, phone });
      if (data.success && data.token) {
        localStorage.setItem('lumiere_token', data.token);
        setToken(data.token);
        setUser(data.user);
        setIsAuthModalOpen(false);
        return { success: true };
      }
      return { success: false, message: data.message || 'Registration failed.' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Registration failed.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('lumiere_token');
    setToken(null);
    setUser(null);
    setWishlist([]);
  };

  const updateProfile = async (data: { name?: string; phone?: string }) => {
    try {
      const res = await authApi.updateProfile(data);
      if (res.success && res.user) {
        setUser((prev) => (prev ? { ...prev, ...res.user } : prev));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const toggleWishlist = async (productId: string) => {
    if (!user) {
      setAuthModalMode('login');
      setIsAuthModalOpen(true);
      return false;
    }

    try {
      const res = await authApi.toggleWishlist(productId);
      if (res.success) {
        setWishlist((prev) => {
          if (prev.includes(productId)) {
            return prev.filter((id) => id !== productId);
          } else {
            return [...prev, productId];
          }
        });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        isLoading,
        login,
        adminLogin,
        register,
        logout,
        updateProfile,
        wishlist,
        toggleWishlist,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalMode,
        setAuthModalMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
