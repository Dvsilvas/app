import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import ProfileSection from './components/ProfileSection';
import SubscriptionSection from './components/SubscriptionSection';
import NotificationSection from './components/NotificationSection';
import SecuritySection from './components/SecuritySection';
import PaymentSection from './components/PaymentSection';
import PrivacySection from './components/PrivacySection';

const AccountSettings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    faithBackground: 'christian',
    denomination: 'nondenominational',
    subscriptionStatus: 'premium',
    dailyUsageCount: 0,
    subscriptionPrice: 9.99,
    nextBillingDate: '2025-01-12',
    twoFactorEnabled: false,
    notificationSettings: {
      dailyReflections: true,
      pushNotifications: true,
      emailNotifications: false,
      reflectionReminders: true,
      deliveryTime: '08:00'
    },
    privacySettings: {
      dataRetention: true,
      analyticsTracking: true,
      shareReflections: false,
      marketingEmails: false
    }
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'User' },
    { id: 'subscription', label: 'Subscription', icon: 'Crown' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'payment', label: 'Payment', icon: 'CreditCard' },
    { id: 'privacy', label: 'Privacy', icon: 'Lock' }
  ];

  const handleUpdateProfile = (profileData) => {
    setUser(prev => ({ ...prev, ...profileData }));
  };

  const handleUpdateNotifications = (notificationSettings) => {
    setUser(prev => ({ ...prev, notificationSettings }));
  };

  const handleUpdatePassword = (passwordData) => {
    console.log('Password updated:', passwordData);
  };

  const handleToggle2FA = (enabled) => {
    setUser(prev => ({ ...prev, twoFactorEnabled: enabled }));
  };

  const handleUpdatePrivacy = (privacySettings) => {
    setUser(prev => ({ ...prev, privacySettings }));
  };

  const handleDeleteAccount = () => {
    console.log('Account deletion requested');
    navigate('/login');
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={handleLogout} />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <button
                onClick={() => navigate('/main-dashboard')}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-250 mb-4"
              >
                <Icon name="ArrowLeft" size={20} />
                <span className="text-sm font-medium">Back to Dashboard</span>
              </button>
              
              <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-2">
                Account Settings
              </h1>
              <p className="text-muted-foreground">
                Manage your profile, subscription, and preferences
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl border border-border overflow-hidden sticky top-24">
                  <div className="p-4">
                    <nav className="space-y-1">
                      {tabs?.map((tab) => (
                        <button
                          key={tab?.id}
                          onClick={() => setActiveTab(tab?.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-250 ${
                            activeTab === tab?.id
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                          }`}
                        >
                          <Icon name={tab?.icon} size={20} />
                          <span className="font-medium text-sm">{tab?.label}</span>
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3 space-y-6">
                {activeTab === 'profile' && (
                  <ProfileSection user={user} onUpdateProfile={handleUpdateProfile} />
                )}

                {activeTab === 'subscription' && (
                  <SubscriptionSection user={user} />
                )}

                {activeTab === 'notifications' && (
                  <NotificationSection user={user} onUpdateNotifications={handleUpdateNotifications} />
                )}

                {activeTab === 'security' && (
                  <SecuritySection 
                    user={user} 
                    onUpdatePassword={handleUpdatePassword}
                    onToggle2FA={handleToggle2FA}
                  />
                )}

                {activeTab === 'payment' && (
                  <PaymentSection user={user} />
                )}

                {activeTab === 'privacy' && (
                  <PrivacySection 
                    user={user} 
                    onUpdatePrivacy={handleUpdatePrivacy}
                    onDeleteAccount={handleDeleteAccount}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AccountSettings;