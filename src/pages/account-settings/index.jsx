import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const AccountSettings = () => {
  const navigate = useNavigate();
  const { user, logout, isPremium, refreshUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // Profile state
  const [name, setName] = useState(user?.name || '');
  
  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'User' },
    { id: 'security', label: 'Security', icon: 'Lock' },
    { id: 'subscription', label: 'Subscription', icon: 'CreditCard' },
    { id: 'data', label: 'Data & Privacy', icon: 'Shield' },
  ];

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await api.updateProfile(name);
      await refreshUser();
      setMessage({ type: 'success', text: 'Profile updated successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await api.updatePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setMessage({ type: 'success', text: 'Password updated successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      await api.deleteAccount();
      logout();
      navigate('/login');
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
      setLoading(false);
    }
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <form onSubmit={handleUpdateProfile} className="bento-item">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="User" size={20} color="#FFD700" />
          Personal Information
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Full Name
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Email Address
            </label>
            <Input
              type="email"
              value={user?.email}
              disabled
              className="bg-muted cursor-not-allowed"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Email cannot be changed
            </p>
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <form onSubmit={handleUpdatePassword} className="bento-item">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Lock" size={20} color="#FFD700" />
          Change Password
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Current Password
            </label>
            <Input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              New Password
            </label>
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Confirm New Password
            </label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-input"
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? 'Updating...' : 'Update Password'}
          </Button>
        </div>
      </form>
    </div>
  );

  const renderSubscriptionTab = () => (
    <div className="space-y-6">
      <div className="bento-item">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name={isPremium ? 'Crown' : 'Sparkles'} size={20} color="#FFD700" />
          Current Plan
        </h3>
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg mb-4">
          <div>
            <p className="font-semibold text-foreground">
              {isPremium ? 'Premium' : 'Free'}
            </p>
            <p className="text-sm text-muted-foreground">
              {isPremium ? '20 daily reflections' : '3 daily reflections'}
            </p>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            isPremium ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
          }`}>
            Active
          </div>
        </div>
        {isPremium && user?.subscription_end_date && (
          <p className="text-sm text-muted-foreground mb-4">
            <Icon name="Calendar" size={14} className="inline mr-1" />
            Renews on: {new Date(user.subscription_end_date).toLocaleDateString()}
          </p>
        )}
        {!isPremium && (
          <Button
            variant="default"
            onClick={() => navigate('/subscription-plans')}
            className="gold-glow"
          >
            <Icon name="Crown" size={18} className="mr-2" />
            Upgrade to Premium
          </Button>
        )}
      </div>

      {isPremium && (
        <div className="bento-item">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
            Premium Benefits
          </h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Check" size={16} color="#10B981" />
              20 daily reflections
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Check" size={16} color="#10B981" />
              Extended Field Notes & Journaling
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Check" size={16} color="#10B981" />
              Text-to-speech audio
            </li>
            <li className="flex items-center gap-2 text-sm text-foreground">
              <Icon name="Check" size={16} color="#10B981" />
              Priority support
            </li>
          </ul>
        </div>
      )}
    </div>
  );

  const renderDataTab = () => (
    <div className="space-y-6">
      <div className="bento-item">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Shield" size={20} color="#10B981" />
          Data Privacy
        </h3>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            Your reflections and personal data are encrypted and stored securely. 
            We never share your information with third parties.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Icon name="Lock" size={14} color="#10B981" />
              End-to-end encryption
            </li>
            <li className="flex items-center gap-2">
              <Icon name="Shield" size={14} color="#10B981" />
              GDPR compliant
            </li>
            <li className="flex items-center gap-2">
              <Icon name="Eye" size={14} color="#10B981" />
              No data sold to third parties
            </li>
          </ul>
        </div>
      </div>

      <div className="bento-item border-error/30">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Trash2" size={20} color="#EF4444" />
          Delete Account
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        
        {!showDeleteConfirm ? (
          <Button
            variant="destructive"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete My Account & Data
          </Button>
        ) : (
          <div className="p-4 bg-error/10 rounded-lg border border-error/20">
            <p className="font-medium text-error mb-3">
              Are you sure? This will permanently delete:
            </p>
            <ul className="text-sm text-muted-foreground mb-4 space-y-1">
              <li>• Your account and profile</li>
              <li>• All reflection history</li>
              <li>• Saved field notes and journals</li>
              <li>• Subscription data</li>
            </ul>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteAccount}
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Yes, Delete Everything'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileTab();
      case 'security': return renderSecurityTab();
      case 'subscription': return renderSubscriptionTab();
      case 'data': return renderDataTab();
      default: return renderProfileTab();
    }
  };

  return (
    <>
      <Helmet>
        <title>Account Settings - Lumiveta</title>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="mb-8">
                <h1 className="font-heading font-bold text-3xl text-gold-gradient mb-2">
                  Account Settings
                </h1>
                <p className="text-muted-foreground">
                  Manage your profile, security, and preferences
                </p>
              </div>

              {/* Message */}
              {message.text && (
                <div className={`mb-6 p-4 rounded-lg ${
                  message.type === 'success' 
                    ? 'bg-success/10 border border-success/20 text-success' 
                    : 'bg-error/10 border border-error/20 text-error'
                }`}>
                  {message.text}
                </div>
              )}

              {/* Layout */}
              <div className="grid lg:grid-cols-4 gap-6">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <div className="glass rounded-xl p-4 sticky top-24">
                    <nav className="space-y-1">
                      {tabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                            activeTab === tab.id
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                          }`}
                        >
                          <Icon name={tab.icon} size={18} />
                          <span className="text-sm font-medium">{tab.label}</span>
                        </button>
                      ))}
                    </nav>

                    {/* Admin Link */}
                    {user?.is_admin && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <button
                          onClick={() => navigate('/admin')}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-primary hover:bg-primary/10 transition-all"
                        >
                          <Icon name="Shield" size={18} />
                          <span className="text-sm font-medium">Admin Panel</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3">
                  {renderTabContent()}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-6">
          <div className="container mx-auto px-4">
            <p className="text-center text-sm text-muted-foreground">
              © 2026 Go Outdoors, LLC. Lumiveta: Light for your path.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default AccountSettings;
