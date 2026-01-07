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
  const [activeTab, setActiveTab] = useState('ai');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [settings, setSettings] = useState({});
  const [adminEmails, setAdminEmails] = useState([]);
  const [users, setUsers] = useState([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [userRecoveryEmail, setUserRecoveryEmail] = useState('');

  const tabs = [
    { id: 'ai', label: 'AI Model', icon: 'Brain' },
    { id: 'database', label: 'Database', icon: 'Database' },
    { id: 'voice', label: 'Voice & Email', icon: 'Volume2' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' },
    { id: 'settings', label: 'Limits & Pricing', icon: 'Settings' },
    { id: 'admins', label: 'Admin Management', icon: 'Users' },
    { id: 'users', label: 'User Management', icon: 'UserCog' },
    { id: 'recovery', label: 'Recovery', icon: 'Key' },
  ];

  // ALL OpenAI Models
  const openaiModels = [
    { value: 'gpt-4o', label: 'GPT-4o (Latest)' },
    { value: 'gpt-4o-2024-11-20', label: 'GPT-4o (2024-11-20)' },
    { value: 'gpt-4o-2024-08-06', label: 'GPT-4o (2024-08-06)' },
    { value: 'gpt-4o-2024-05-13', label: 'GPT-4o (2024-05-13)' },
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini' },
    { value: 'gpt-4o-mini-2024-07-18', label: 'GPT-4o Mini (2024-07-18)' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
    { value: 'gpt-4-turbo-2024-04-09', label: 'GPT-4 Turbo (2024-04-09)' },
    { value: 'gpt-4-turbo-preview', label: 'GPT-4 Turbo Preview' },
    { value: 'gpt-4-0125-preview', label: 'GPT-4 (0125-preview)' },
    { value: 'gpt-4-1106-preview', label: 'GPT-4 (1106-preview)' },
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'gpt-4-0613', label: 'GPT-4 (0613)' },
    { value: 'gpt-4-32k', label: 'GPT-4 32K' },
    { value: 'gpt-4-32k-0613', label: 'GPT-4 32K (0613)' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    { value: 'gpt-3.5-turbo-0125', label: 'GPT-3.5 Turbo (0125)' },
    { value: 'gpt-3.5-turbo-1106', label: 'GPT-3.5 Turbo (1106)' },
    { value: 'gpt-3.5-turbo-16k', label: 'GPT-3.5 Turbo 16K' },
    { value: 'o1-preview', label: 'O1 Preview' },
    { value: 'o1-mini', label: 'O1 Mini' },
  ];

  // ALL Anthropic Claude Models
  const anthropicModels = [
    { value: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet (Latest)' },
    { value: 'claude-3-5-sonnet-20240620', label: 'Claude 3.5 Sonnet (2024-06-20)' },
    { value: 'claude-3-5-haiku-20241022', label: 'Claude 3.5 Haiku' },
    { value: 'claude-3-opus-20240229', label: 'Claude 3 Opus' },
    { value: 'claude-3-sonnet-20240229', label: 'Claude 3 Sonnet' },
    { value: 'claude-3-haiku-20240307', label: 'Claude 3 Haiku' },
    { value: 'claude-2.1', label: 'Claude 2.1' },
    { value: 'claude-2.0', label: 'Claude 2.0' },
    { value: 'claude-instant-1.2', label: 'Claude Instant 1.2' },
  ];

  // ALL Google Gemini Models
  const googleModels = [
    { value: 'gemini-2.0-flash-exp', label: 'Gemini 2.0 Flash (Experimental)' },
    { value: 'gemini-2.0-flash-thinking-exp', label: 'Gemini 2.0 Flash Thinking' },
    { value: 'gemini-exp-1206', label: 'Gemini Experimental (1206)' },
    { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
    { value: 'gemini-1.5-pro-latest', label: 'Gemini 1.5 Pro (Latest)' },
    { value: 'gemini-1.5-pro-002', label: 'Gemini 1.5 Pro (002)' },
    { value: 'gemini-1.5-pro-001', label: 'Gemini 1.5 Pro (001)' },
    { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
    { value: 'gemini-1.5-flash-latest', label: 'Gemini 1.5 Flash (Latest)' },
    { value: 'gemini-1.5-flash-002', label: 'Gemini 1.5 Flash (002)' },
    { value: 'gemini-1.5-flash-001', label: 'Gemini 1.5 Flash (001)' },
    { value: 'gemini-1.5-flash-8b', label: 'Gemini 1.5 Flash 8B' },
    { value: 'gemini-1.0-pro', label: 'Gemini 1.0 Pro' },
    { value: 'gemini-1.0-pro-001', label: 'Gemini 1.0 Pro (001)' },
    { value: 'gemini-1.0-pro-002', label: 'Gemini 1.0 Pro (002)' },
    { value: 'gemini-pro', label: 'Gemini Pro' },
    { value: 'gemini-pro-vision', label: 'Gemini Pro Vision' },
  ];

  // Database providers
  const databaseProviders = [
    { value: 'mongodb', label: 'MongoDB (Current)' },
    { value: 'supabase', label: 'Supabase (PostgreSQL)' },
    { value: 'firebase', label: 'Firebase Firestore' },
    { value: 'planetscale', label: 'PlanetScale (MySQL)' },
    { value: 'neon', label: 'Neon (PostgreSQL)' },
    { value: 'custom', label: 'Custom Database' },
  ];

  // Voice providers
  const voiceProviders = [
    { value: 'browser', label: 'Free Browser Speech (Default)' },
    { value: 'elevenlabs', label: 'ElevenLabs' },
    { value: 'amazon_polly', label: 'Amazon Polly' },
    { value: 'google_tts', label: 'Google Text-to-Speech' },
    { value: 'azure_tts', label: 'Azure Speech Services' },
    { value: 'openai_tts', label: 'OpenAI TTS' },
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

  const getModelsForProvider = () => {
    switch (settings.llm_provider) {
      case 'openai': return openaiModels;
      case 'anthropic': return anthropicModels;
      case 'google': return googleModels;
      default: return openaiModels;
    }
  };

  const renderAITab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Brain" size={20} color="#FFD700" />
          AI Model Configuration
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Choose your preferred AI provider and model. You must provide your own API key.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              LLM Provider
            </label>
            <select
              value={settings.llm_provider || 'openai'}
              onChange={(e) => {
                updateSetting('llm_provider', e.target.value);
                // Reset model when provider changes
                const defaultModel = e.target.value === 'openai' ? 'gpt-4o' 
                  : e.target.value === 'anthropic' ? 'claude-3-5-sonnet-20241022'
                  : 'gemini-2.0-flash-exp';
                updateSetting('llm_model', defaultModel);
              }}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic (Claude)</option>
              <option value="google">Google (Gemini)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Model ({getModelsForProvider().length} available)
            </label>
            <select
              value={settings.llm_model || 'gpt-4o'}
              onChange={(e) => updateSetting('llm_model', e.target.value)}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              {getModelsForProvider().map(model => (
                <option key={model.value} value={model.value}>
                  {model.label}
                </option>
              ))}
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
              placeholder={settings.llm_provider === 'openai' ? 'sk-...' 
                : settings.llm_provider === 'anthropic' ? 'sk-ant-...'
                : 'AIza...'}
              className="bg-input"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Get your API key from: {settings.llm_provider === 'openai' ? 'platform.openai.com' 
                : settings.llm_provider === 'anthropic' ? 'console.anthropic.com'
                : 'aistudio.google.com'}
            </p>
          </div>
        </div>
      </div>
      
      <div className="glass rounded-xl p-6 border border-primary/20">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
          Current Configuration
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Provider:</span>
            <span className="ml-2 text-foreground">{settings.llm_provider || 'openai'}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Model:</span>
            <span className="ml-2 text-foreground">{settings.llm_model || 'gpt-4o'}</span>
          </div>
          <div>
            <span className="text-muted-foreground">API Key:</span>
            <span className="ml-2 text-foreground">{settings.llm_api_key ? '✓ Configured' : '✗ Not set'}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDatabaseTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Database" size={20} color="#FFD700" />
          Database Configuration
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Configure your preferred database. You can swap databases without code changes.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Database Provider
            </label>
            <select
              value={settings.database_provider || 'mongodb'}
              onChange={(e) => updateSetting('database_provider', e.target.value)}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              {databaseProviders.map(db => (
                <option key={db.value} value={db.value}>{db.label}</option>
              ))}
            </select>
          </div>

          {settings.database_provider === 'mongodb' && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                MongoDB Connection String
              </label>
              <Input
                type="password"
                value={settings.mongodb_url || ''}
                onChange={(e) => updateSetting('mongodb_url', e.target.value)}
                placeholder="mongodb+srv://user:pass@cluster.mongodb.net/dbname"
                className="bg-input"
              />
            </div>
          )}

          {settings.database_provider === 'supabase' && (
            <>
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
            </>
          )}

          {settings.database_provider === 'firebase' && (
            <>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Firebase Project ID
                </label>
                <Input
                  type="text"
                  value={settings.firebase_project_id || ''}
                  onChange={(e) => updateSetting('firebase_project_id', e.target.value)}
                  placeholder="my-project-id"
                  className="bg-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Firebase Service Account JSON
                </label>
                <textarea
                  value={settings.firebase_service_account || ''}
                  onChange={(e) => updateSetting('firebase_service_account', e.target.value)}
                  placeholder='{"type": "service_account", ...}'
                  rows={4}
                  className="w-full p-3 rounded-lg bg-input border border-border text-foreground resize-none"
                />
              </div>
            </>
          )}

          {settings.database_provider === 'planetscale' && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                PlanetScale Connection String
              </label>
              <Input
                type="password"
                value={settings.planetscale_url || ''}
                onChange={(e) => updateSetting('planetscale_url', e.target.value)}
                placeholder="mysql://user:pass@host/database?ssl={'rejectUnauthorized':true}"
                className="bg-input"
              />
            </div>
          )}

          {settings.database_provider === 'neon' && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Neon Connection String
              </label>
              <Input
                type="password"
                value={settings.neon_url || ''}
                onChange={(e) => updateSetting('neon_url', e.target.value)}
                placeholder="postgres://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb"
                className="bg-input"
              />
            </div>
          )}

          {settings.database_provider === 'custom' && (
            <>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Database Type
                </label>
                <Input
                  type="text"
                  value={settings.custom_db_type || ''}
                  onChange={(e) => updateSetting('custom_db_type', e.target.value)}
                  placeholder="postgresql, mysql, etc."
                  className="bg-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Connection String
                </label>
                <Input
                  type="password"
                  value={settings.custom_db_url || ''}
                  onChange={(e) => updateSetting('custom_db_url', e.target.value)}
                  placeholder="Your database connection string"
                  className="bg-input"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderVoiceTab = () => (
    <div className="space-y-6">
      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Volume2" size={20} color="#FFD700" />
          Voice / Text-to-Speech Configuration
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Choose your voice provider. Free browser speech works offline; premium providers offer better voices.
        </p>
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
              {voiceProviders.map(v => (
                <option key={v.value} value={v.value}>{v.label}</option>
              ))}
            </select>
          </div>

          {settings.voice_provider === 'elevenlabs' && (
            <>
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
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Voice ID (Optional)
                </label>
                <Input
                  type="text"
                  value={settings.elevenlabs_voice_id || ''}
                  onChange={(e) => updateSetting('elevenlabs_voice_id', e.target.value)}
                  placeholder="Leave empty for default voice"
                  className="bg-input"
                />
              </div>
            </>
          )}

          {settings.voice_provider === 'amazon_polly' && (
            <>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  AWS Access Key ID
                </label>
                <Input
                  type="password"
                  value={settings.aws_access_key || ''}
                  onChange={(e) => updateSetting('aws_access_key', e.target.value)}
                  placeholder="AKIA..."
                  className="bg-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  AWS Secret Access Key
                </label>
                <Input
                  type="password"
                  value={settings.aws_secret_key || ''}
                  onChange={(e) => updateSetting('aws_secret_key', e.target.value)}
                  placeholder="Your secret key"
                  className="bg-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  AWS Region
                </label>
                <Input
                  type="text"
                  value={settings.aws_region || 'us-east-1'}
                  onChange={(e) => updateSetting('aws_region', e.target.value)}
                  placeholder="us-east-1"
                  className="bg-input"
                />
              </div>
            </>
          )}

          {settings.voice_provider === 'google_tts' && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Google Cloud Service Account JSON
              </label>
              <textarea
                value={settings.google_tts_credentials || ''}
                onChange={(e) => updateSetting('google_tts_credentials', e.target.value)}
                placeholder='{"type": "service_account", ...}'
                rows={4}
                className="w-full p-3 rounded-lg bg-input border border-border text-foreground resize-none"
              />
            </div>
          )}

          {settings.voice_provider === 'azure_tts' && (
            <>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Azure Speech Key
                </label>
                <Input
                  type="password"
                  value={settings.azure_speech_key || ''}
                  onChange={(e) => updateSetting('azure_speech_key', e.target.value)}
                  placeholder="Your Azure Speech key"
                  className="bg-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Azure Region
                </label>
                <Input
                  type="text"
                  value={settings.azure_region || 'eastus'}
                  onChange={(e) => updateSetting('azure_region', e.target.value)}
                  placeholder="eastus"
                  className="bg-input"
                />
              </div>
            </>
          )}

          {settings.voice_provider === 'openai_tts' && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                OpenAI API Key (same as AI Model if using OpenAI)
              </label>
              <Input
                type="password"
                value={settings.openai_tts_key || settings.llm_api_key || ''}
                onChange={(e) => updateSetting('openai_tts_key', e.target.value)}
                placeholder="sk-..."
                className="bg-input"
              />
            </div>
          )}
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Icon name="Mail" size={20} color="#FFD700" />
          Email Configuration
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Email Provider
            </label>
            <select
              value={settings.email_provider || 'resend'}
              onChange={(e) => updateSetting('email_provider', e.target.value)}
              className="w-full p-3 rounded-lg bg-input border border-border text-foreground"
            >
              <option value="resend">Resend</option>
              <option value="sendgrid">SendGrid</option>
              <option value="mailgun">Mailgun</option>
              <option value="ses">Amazon SES</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              API Key
            </label>
            <Input
              type="password"
              value={settings.email_api_key || settings.resend_api_key || ''}
              onChange={(e) => updateSetting('email_api_key', e.target.value)}
              placeholder={settings.email_provider === 'resend' ? 're_...' : 'Your API key'}
              className="bg-input"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Used for password reset emails and Daily Veta notifications
            </p>
          </div>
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
              placeholder="sk_live_... or sk_test_..."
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
              placeholder="pk_live_... or pk_test_..."
              className="bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Stripe Webhook Secret (Optional)
            </label>
            <Input
              type="password"
              value={settings.stripe_webhook_secret || ''}
              onChange={(e) => updateSetting('stripe_webhook_secret', e.target.value)}
              placeholder="whsec_..."
              className="bg-input"
            />
          </div>
        </div>
      </div>
    </div>
  );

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
          Admin Whitelist ({adminEmails.length})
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
      case 'ai': return renderAITab();
      case 'database': return renderDatabaseTab();
      case 'voice': return renderVoiceTab();
      case 'payments': return renderPaymentsTab();
      case 'settings': return renderSettingsTab();
      case 'admins': return renderAdminsTab();
      case 'users': return renderUsersTab();
      case 'recovery': return renderRecoveryTab();
      default: return renderAITab();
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

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold text-gold-gradient mb-2">
                  Admin Command Center
                </h1>
                <p className="text-muted-foreground">
                  Fully customizable settings - No external dependencies
                </p>
              </div>

              {message.text && (
                <div className={`mb-6 p-4 rounded-lg ${
                  message.type === 'success' 
                    ? 'bg-success/10 border border-success/20 text-success' 
                    : 'bg-error/10 border border-error/20 text-error'
                }`}>
                  {message.text}
                </div>
              )}

              <div className="grid lg:grid-cols-4 gap-6">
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

                <div className="lg:col-span-3">
                  {renderTabContent()}
                </div>
              </div>
            </div>
          </div>
        </main>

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
