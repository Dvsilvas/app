import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import LumivetaLogo from '../../components/LumivetaLogo';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showMasterRecovery, setShowMasterRecovery] = useState(false);
  const [masterKey, setMasterKey] = useState('');
  const [masterLoading, setMasterLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/main-dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleMasterRecovery = async (e) => {
    e.preventDefault();
    setMasterLoading(true);
    setError('');

    try {
      const api = (await import('../../services/api')).default;
      const data = await api.masterRecovery(masterKey);
      if (data.token) {
        window.location.reload(); // Reload to pick up new auth state
      }
    } catch (err) {
      setError(err.message || 'Invalid master recovery key');
    } finally {
      setMasterLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign In - Lumiveta</title>
        <meta name="description" content="Sign in to access your Lumiveta spiritual guidance and saved reflections" />
      </Helmet>

      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Welcome */}
            <div className="hidden lg:block">
              <div className="max-w-md">
                <LumivetaLogo size="large" className="mb-8" />
                <h1 className="font-heading text-4xl font-bold text-foreground mb-4">
                  <span className="text-gold-gradient">Light</span> for your path
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Find biblical guidance, encouragement, and peace through AI-powered 
                  spiritual mentorship grounded in scripture.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 glass rounded-lg p-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon name="BookOpen" size={20} color="#FFD700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Scripture-Grounded</h3>
                      <p className="text-sm text-muted-foreground">
                        Every response rooted in NIV, KJV, and ESV translations
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 glass rounded-lg p-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon name="Heart" size={20} color="#FFD700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">7-Part Response</h3>
                      <p className="text-sm text-muted-foreground">
                        Reflection, Verse, Story, Fuel, Footsteps, Field Notes, Soul-Anchor
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 glass rounded-lg p-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon name="Shield" size={20} color="#FFD700" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">Safe & Private</h3>
                      <p className="text-sm text-muted-foreground">
                        Your reflections are encrypted and never shared
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full max-w-md mx-auto">
              <div className="glass rounded-2xl border border-primary/20 p-8">
                <div className="text-center mb-8 lg:hidden">
                  <LumivetaLogo size="default" className="justify-center mb-4" />
                </div>

                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-4 lg:hidden">
                    <Icon name="Sparkles" size={32} color="#FFD700" />
                  </div>
                  <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
                    Welcome Back
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Sign in to continue your spiritual journey
                  </p>
                </div>

                {error && (
                  <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
                    <p className="text-sm text-error">{error}</p>
                  </div>
                )}

                {!showMasterRecovery ? (
                  <>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address
                        </label>
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          required
                          className="bg-input border-border"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-sm font-medium text-foreground">
                            Password
                          </label>
                          <Link
                            to="/forgot-password"
                            className="text-xs text-primary hover:underline"
                          >
                            Forgot Password?
                          </Link>
                        </div>
                        <Input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          required
                          className="bg-input border-border"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="default"
                        fullWidth
                        disabled={loading}
                        className="gold-glow mt-6"
                      >
                        {loading ? 'Signing In...' : 'Sign In'}
                      </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-border text-center">
                      <p className="text-sm text-muted-foreground">
                        Don't have an account?{' '}
                        <Link
                          to="/register"
                          className="text-primary hover:underline font-medium"
                        >
                          Create Account
                        </Link>
                      </p>
                    </div>

                    <button
                      onClick={() => setShowMasterRecovery(true)}
                      className="mt-4 w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Admin Master Recovery
                    </button>
                  </>
                ) : (
                  <>
                    <form onSubmit={handleMasterRecovery} className="space-y-4">
                      <div className="glass rounded-lg p-4 mb-4">
                        <div className="flex items-start gap-2">
                          <Icon name="AlertTriangle" size={16} color="#FFD700" className="flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-muted-foreground">
                            Master Recovery is for emergency admin access only. 
                            This action is logged.
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Master Recovery Key
                        </label>
                        <Input
                          type="password"
                          value={masterKey}
                          onChange={(e) => setMasterKey(e.target.value)}
                          placeholder="LUMIVETA_MASTER_..."
                          required
                          className="bg-input border-border"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="default"
                        fullWidth
                        disabled={masterLoading}
                        className="mt-4"
                      >
                        {masterLoading ? 'Verifying...' : 'Access Admin'}
                      </Button>

                      <button
                        type="button"
                        onClick={() => setShowMasterRecovery(false)}
                        className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors mt-2"
                      >
                        ← Back to Login
                      </button>
                    </form>
                  </>
                )}
              </div>

              <p className="text-center text-xs text-muted-foreground mt-6">
                © 2026 Go Outdoors, LLC. Lumiveta: Light for your path.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
