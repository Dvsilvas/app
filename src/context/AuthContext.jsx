import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFirstLoginDisclaimer, setShowFirstLoginDisclaimer] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = api.getToken();
    if (token) {
      try {
        const userData = await api.getMe();
        setUser(userData);
        
        // Check localStorage for first login flag
        const storedUser = localStorage.getItem('lumiveta_user');
        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          if (parsed.first_login) {
            setShowFirstLoginDisclaimer(true);
            // Clear the first login flag
            localStorage.setItem('lumiveta_user', JSON.stringify({ ...parsed, first_login: false }));
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        api.logout();
        setUser(null);
      }
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    const data = await api.login(email, password);
    setUser(data.user);
    localStorage.setItem('lumiveta_user', JSON.stringify(data.user));
    
    if (data.user.first_login) {
      setShowFirstLoginDisclaimer(true);
    }
    
    return data;
  };

  const register = async (email, password, name) => {
    const data = await api.register(email, password, name);
    setUser(data.user);
    localStorage.setItem('lumiveta_user', JSON.stringify(data.user));
    setShowFirstLoginDisclaimer(true); // Always show on first registration
    return data;
  };

  const logout = () => {
    api.logout();
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const userData = await api.getMe();
      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Failed to refresh user:', error);
      return null;
    }
  };

  const dismissDisclaimer = () => {
    setShowFirstLoginDisclaimer(false);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    refreshUser,
    showFirstLoginDisclaimer,
    dismissDisclaimer,
    isAuthenticated: !!user,
    isAdmin: user?.is_admin || false,
    isPremium: user?.subscription_status === 'premium',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
