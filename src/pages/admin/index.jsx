import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import LumivetaLogo from '../../components/LumivetaLogo';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('settings');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // Settings state
  const [settings, setSettings] = useState({});
  const [adminEmails, setAdminEmails] = useState([]);
  const [users, setUsers] = useState([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [userRecoveryEmail, setUserRecoveryEmail] = useState('');

  const tabs = [
    { id: 'settings', label: 'Settings', icon: 'Settings' },
    { id: 'admins', label: 'Admin Management', icon: 'Users' },
    { id: 'users', label: 'User Management', icon: 'UserCog' },
    { id: 'database', label: 'Database', icon: 'Database' },
    { id: 'ai', label: 'AI Model', icon: 'Brain' },
    { id: 'voice', label: 'Voice', icon: 'Volume2' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' },
    { id: 'recovery', label: 'Recovery', icon: 'Key' },
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [settingsData, adminsData, usersData] = await Promise.all([
        api.getAdminSettings(),
        api.getAdminWhitelist(),
        api.getAdminUsers(),
      ]);
      
      // Convert settings array to object
      const settingsObj = {};
      settingsData.forEach(s => {
        settingsObj[s.key] = s.value;
      });
      setSettings(settingsObj);
      setAdminEmails(adminsData);
      setUsers(usersData);
    } catch (error) {
      console.error('Error loading admin data:', error);
      setMessage({ type: 'error', text: 'Failed to load admin data' });
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = async (key, value) => {
    setSaving(true);
    try {
      await api.updateAdminSetting(key, value);
      setSettings(prev => ({ ...prev, [key]: value }));
      setMessage({ type: 'success', text: 'Setting updated successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const addAdmin = async () => {
    if (!newAdminEmail) return;
    try {
      await api.manageAdminWhitelist(newAdminEmail, 'add');
      setAdminEmails(prev => [...prev, { email: newAdminEmail, added_at: new Date() }]);
      setNewAdminEmail('');
      setMessage({ type: 'success', text: 'Admin added successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const removeAdmin = async (email) => {
    try {
      await api.manageAdminWhitelist(email, 'remove');
      setAdminEmails(prev => prev.filter(a => a.email !== email));
      setMessage({ type: 'success', text: 'Admin removed successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const resetUserCount = async () => {
    if (!userRecoveryEmail) return;
    try {
      await api.adminUserRecovery(userRecoveryEmail);
      setUserRecoveryEmail('');
      setMessage({ type: 'success', text: 'User generation count reset successfully' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const renderSettingsTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Zap" size={20} color="#FFD700" />
          Usage Limits
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Free Daily Limit
            </label>
            <Input
              type="number"
              value={settings.free_daily_limit || 3}
              onChange={(e) => updateSetting('free_daily_limit', parseInt(e.target.value))}
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Paid Daily Limit
            </label>
            <Input
              type="number"
              value={settings.paid_daily_limit || 20}
              onChange={(e) => updateSetting('paid_daily_limit', parseInt(e.target.value))}
              className="bg-input"
            />
          </div>
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="DollarSign" size={20} color="#FFD700" />
          Pricing
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Monthly Price ($)
            </label>
            <Input
              type="number"
              step="0.01"
              value={settings.monthly_price || 9.99}
              onChange={(e) => updateSetting('monthly_price', parseFloat(e.target.value))}
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Yearly Price ($)
            </label>
            <Input
              type="number"
              step="0.01"
              value={settings.yearly_price || 107.88}
              onChange={(e) => updateSetting('yearly_price', parseFloat(e.target.value))}
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Trial Days
            </label>
            <Input
              type="number"
              value={settings.trial_days || 7}
              onChange={(e) => updateSetting('trial_days', parseInt(e.target.value))}
              className="bg-input"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdminsTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="UserPlus" size={20} color="#FFD700" />
          Add New Admin
        </h3>
        <div className="flex gap-3">
          <Input
            type="email"
            value={newAdminEmail}
            onChange={(e) => setNewAdminEmail(e.target.value)}
            placeholder="admin@email.com"
            className="bg-input flex-1"
          />
          <Button onClick={addAdmin} disabled={!newAdminEmail}>
            Add Admin
          </Button>
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Users" size={20} color="#FFD700" />
          Admin Whitelist
        </h3>
        <div className="space-y-3">
          {adminEmails.map((admin, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground">{admin.email}</p>
                <p className="text-xs text-muted-foreground">
                  Added: {new Date(admin.added_at).toLocaleDateString()}
                </p>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeAdmin(admin.email)}
                disabled={admin.email === user?.email}
              >
                <Icon name="Trash2" size={16} />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderUsersTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="RefreshCw" size={20} color="#FFD700" />
          Reset User Generation Count
        </h3>
        <div className="flex gap-3">
          <Input
            type="email"
            value={userRecoveryEmail}
            onChange={(e) => setUserRecoveryEmail(e.target.value)}
            placeholder="user@email.com"
            className="bg-input flex-1"
          />
          <Button onClick={resetUserCount} disabled={!userRecoveryEmail}>
            Reset Count
          </Button>
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Users" size={20} color="#FFD700" />
          All Users ({users.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-2 text-muted-foreground">Email</th>
                <th className="text-left p-2 text-muted-foreground">Name</th>
                <th className="text-left p-2 text-muted-foreground">Status</th>
                <th className="text-left p-2 text-muted-foreground">Admin</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, idx) => (
                <tr key={idx} className="border-b border-border/50">
                  <td className="p-2 text-foreground">{u.email}</td>
                  <td className="p-2 text-foreground">{u.name}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      u.subscription_status === 'premium' 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {u.subscription_status}
                    </span>
                  </td>
                  <td className="p-2">
                    {u.is_admin && <Icon name="Shield" size={16} color="#FFD700" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderDatabaseTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Database" size={20} color="#FFD700" />
          Supabase Configuration (Optional)
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Configure Supabase if you want to use it as an alternative to MongoDB.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Supabase URL
            </label>
            <Input
              type="url"
              value={settings.supabase_url || ''}
              onChange={(e) => updateSetting('supabase_url', e.target.value)}
              placeholder="https://your-project.supabase.co"
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Supabase Service Role Key
            </label>
            <Input
              type="password"
              value={settings.supabase_service_key || ''}
              onChange={(e) => updateSetting('supabase_service_key', e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              className="bg-input"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderAITab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Brain" size={20} color="#FFD700" />
          AI Model Configuration
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              LLM Provider
            </label>
            <select
              value={settings.llm_provider || 'openai'}
              onChange={(e) => updateSetting('llm_provider', e.target.value)}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic (Claude)</option>
              <option value="google">Google (Gemini)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Model Name
            </label>
            <select
              value={settings.llm_model || 'gpt-4o-mini'}
              onChange={(e) => updateSetting('llm_model', e.target.value)}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              {settings.llm_provider === 'openai' && (
                <>
                  <option value="gpt-4o-mini">GPT-4o Mini</option>
                  <option value="gpt-4o">GPT-4o</option>
                  <option value="gpt-4-turbo">GPT-4 Turbo</option>
                </>
              )}
              {settings.llm_provider === 'anthropic' && (
                <>
                  <option value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet</option>
                  <option value="claude-3-opus-20240229">Claude 3 Opus</option>
                  <option value="claude-3-haiku-20240307">Claude 3 Haiku</option>
                </>
              )}
              {settings.llm_provider === 'google' && (
                <>
                  <option value="gemini-2.0-flash-exp">Gemini 2.0 Flash</option>
                  <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                  <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                </>
              )}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              API Key
            </label>
            <Input
              type="password"
              value={settings.llm_api_key || ''}
              onChange={(e) => updateSetting('llm_api_key', e.target.value)}
              placeholder="sk-..."
              className="bg-input"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Enter your API key for the selected provider
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderVoiceTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Volume2" size={20} color="#FFD700" />
          Voice Configuration
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Voice Provider
            </label>
            <select
              value={settings.voice_provider || 'browser'}
              onChange={(e) => updateSetting('voice_provider', e.target.value)}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              <option value="browser">Free Browser Speech (Default)</option>
              <option value="elevenlabs">ElevenLabs (Premium Voice)</option>
            </select>
          </div>
          {settings.voice_provider === 'elevenlabs' && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                ElevenLabs API Key
              </label>
              <Input
                type="password"
                value={settings.elevenlabs_api_key || ''}
                onChange={(e) => updateSetting('elevenlabs_api_key', e.target.value)}
                placeholder="xi-..."
                className="bg-input"
              />
            </div>
          )}
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Mail" size={20} color="#FFD700" />
          Email Configuration (Resend)
        </h3>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Resend API Key
          </label>
          <Input
            type="password"
            value={settings.resend_api_key || ''}
            onChange={(e) => updateSetting('resend_api_key', e.target.value)}
            placeholder="re_..."
            className="bg-input"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Required for password reset emails and Daily Veta notifications
          </p>
        </div>
      </div>
    </div>
  );

  const renderPaymentsTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="CreditCard" size={20} color="#FFD700" />
          Stripe Configuration
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Stripe Secret Key
            </label>
            <Input
              type="password"
              value={settings.stripe_secret_key || ''}
              onChange={(e) => updateSetting('stripe_secret_key', e.target.value)}
              placeholder="sk_live_..."
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Stripe Publishable Key
            </label>
            <Input
              type="password"
              value={settings.stripe_publishable_key || ''}
              onChange={(e) => updateSetting('stripe_publishable_key', e.target.value)}
              placeholder="pk_live_..."
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Monthly Price ID (Optional)
            </label>
            <Input
              type="text"
              value={settings.stripe_monthly_price_id || ''}
              onChange={(e) => updateSetting('stripe_monthly_price_id', e.target.value)}
              placeholder="price_..."
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Yearly Price ID (Optional)
            </label>
            <Input
              type="text"
              value={settings.stripe_yearly_price_id || ''}
              onChange={(e) => updateSetting('stripe_yearly_price_id', e.target.value)}
              placeholder="price_..."
              className="bg-input"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecoveryTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6 border-warning/30 border">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Key" size={20} color="#FFD700" />
          Master Recovery Key
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          This key allows emergency admin access. Store it securely and never share it.
        </p>
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Current Master Recovery Key
          </label>
          <Input
            type="password"
            value={settings.master_recovery_key || ''}
            onChange={(e) => updateSetting('master_recovery_key', e.target.value)}
            placeholder="LUMIVETA_MASTER_..."
            className="bg-input"
          />
          <p className="text-xs text-warning mt-2">
            ⚠️ Changing this will invalidate any previously shared recovery key
          </p>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'settings': return renderSettingsTab();
      case 'admins': return renderAdminsTab();
      case 'users': return renderUsersTab();
      case 'database': return renderDatabaseTab();
      case 'ai': return renderAITab();
      case 'voice': return renderVoiceTab();
      case 'payments': return renderPaymentsTab();
      case 'recovery': return renderRecoveryTab();
      default: return renderSettingsTab();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Command Center - Lumiveta Admin</title>
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <LumivetaLogo size="small" />
                <span className="text-sm font-medium text-primary px-2 py-1 bg-primary/10 rounded">
                  Command Center
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => navigate('/main-dashboard')}>
                  <Icon name="Home" size={18} />
                  <span className="ml-2 hidden sm:inline">Dashboard</span>
                </Button>
                <Button variant="ghost" onClick={logout}>
                  <Icon name="LogOut" size={18} />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {/* Title */}
              <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold text-gold-gradient mb-2">
                  Admin Command Center
                </h1>
                <p className="text-muted-foreground">
                  Manage all Lumiveta settings, users, and integrations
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

export default Admin;
