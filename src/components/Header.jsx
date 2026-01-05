import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './AppIcon';


const Header = ({ user, onLogout }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isActive = (path) => location?.pathname === path;

  const navigationItems = [
    { path: '/main-dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { path: '/reflection-history', label: 'My Reflections', icon: 'BookOpen' },
    { path: '/account-settings', label: 'Account', icon: 'Settings' },
    { path: '/subscription-plans', label: 'Subscription', icon: 'CreditCard' },
  ];

  const isPremium = user?.subscriptionStatus === 'premium';
  const dailyUsageLimit = user?.dailyUsageCount || 0;
  const maxDailyUsage = 5;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-gentle border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/main-dashboard" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center transition-transform duration-250 hover:scale-105">
                <Icon name="Heart" size={24} color="var(--color-primary)" />
              </div>
              <span className="font-heading font-semibold text-lg text-foreground hidden sm:block">
                You're Not Alone
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-250 ease-gentle ${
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
              <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-lg bg-card">
                {isPremium ? (
                  <div className="flex items-center gap-2">
                    <Icon name="Crown" size={16} color="var(--color-accent)" />
                    <span className="text-sm font-caption text-accent">Premium</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-caption text-muted-foreground">
                      Daily: {dailyUsageLimit}/{maxDailyUsage}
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
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="User" size={16} color="var(--color-primary)" />
                </div>
                <Icon name="ChevronDown" size={16} />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-gentle overflow-hidden">
                  <Link
                    to="/account-settings"
                    className="flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors duration-250"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <Icon name="Settings" size={16} />
                    <span className="text-sm">Settings</span>
                  </Link>
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      onLogout?.();
                    }}
                    className="w-full flex items-center gap-2 px-4 py-3 hover:bg-muted transition-colors duration-250 text-left"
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
              <Icon name={mobileMenuOpen ? 'X' : 'Menu'} size={24} />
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
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-250 ease-gentle ${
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
                <div className="flex items-center justify-between px-4 py-2 bg-card rounded-lg mb-2">
                  {isPremium ? (
                    <div className="flex items-center gap-2">
                      <Icon name="Crown" size={16} color="var(--color-accent)" />
                      <span className="text-sm font-caption text-accent">Premium Member</span>
                    </div>
                  ) : (
                    <span className="text-sm font-caption text-muted-foreground">
                      Daily Usage: {dailyUsageLimit}/{maxDailyUsage}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout?.();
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