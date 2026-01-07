import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from './AppIcon';
import LumivetaLogo from './LumivetaLogo';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAdmin, isPremium } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (path) => location?.pathname === path;

  const navigationItems = [
    { path: '/main-dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/history', label: 'My Gold Mine', icon: 'Gem' },
    { path: '/account-settings', label: 'Account', icon: 'Settings' },
    { path: '/subscription-plans', label: 'Upgrade', icon: 'Crown' },
  ];

  // Add admin link if user is admin
  if (isAdmin) {
    navigationItems.push({ path: '/admin', label: 'Admin', icon: 'Shield' });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const usage = user?.usage || { used: 0, limit: 3, remaining: 3 };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/main-dashboard" className="transition-transform duration-250 hover:scale-105">
              <LumivetaLogo size="small" />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-250 ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span className="font-medium text-sm">{item?.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-lg glass">
                {isPremium ? (
                  <div className="flex items-center gap-2">
                    <Icon name="Crown" size={16} color="#FFD700" />
                    <span className="text-sm font-caption text-primary">Premium</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Icon name="Sparkles" size={16} color="#FFD700" />
                    <span className="text-xs font-caption text-muted-foreground">
                      {usage.remaining}/{usage.limit} today
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="relative hidden lg:block">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors duration-250"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                  <Icon name="User" size={16} color="#FFD700" />
                </div>
                <Icon name="ChevronDown" size={16} color="#94A3B8" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 glass border border-border rounded-xl shadow-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="font-medium text-foreground truncate">{user?.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <Link
                    to="/account-settings"
                    className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors duration-250"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <Icon name="Settings" size={16} />
                    <span className="text-sm">Settings</span>
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors duration-250"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <Icon name="Shield" size={16} color="#FFD700" />
                      <span className="text-sm">Admin Panel</span>
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors duration-250 text-left border-t border-border"
                  >
                    <Icon name="LogOut" size={16} />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-250"
            >
              <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={24} color="#F8FAFC" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-250 ${
                    isActive(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.label}</span>
                </Link>
              ))}
            </nav>

            {user && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between px-4 py-2 glass rounded-lg mb-2">
                  {isPremium ? (
                    <div className="flex items-center gap-2">
                      <Icon name="Crown" size={16} color="#FFD700" />
                      <span className="text-sm font-caption text-primary">Premium Member</span>
                    </div>
                  ) : (
                    <span className="text-sm font-caption text-muted-foreground">
                      Daily: {usage.remaining}/{usage.limit}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-250"
                >
                  <Icon name="LogOut" size={20} />
                  <span className="font-medium">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
