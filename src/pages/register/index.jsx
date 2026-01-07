import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import LumivetaLogo from '../../components/LumivetaLogo';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await register(formData.email, formData.password, formData.name);
      navigate('/main-dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Create Account - Lumiveta</title>
        <meta name="description" content="Join Lumiveta for personalized biblical guidance and spiritual support" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-block">
                <LumivetaLogo size="large" />
              </Link>
              <h1 className="font-heading font-semibold text-3xl lg:text-4xl text-foreground mt-6 mb-3">
                Begin Your Journey of <span className="text-gold-gradient">Light</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Create your account to access personalized biblical guidance and spiritual support
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Benefits Section */}
              <div className="order-2 lg:order-1">
                <div className="lg:sticky lg:top-8 space-y-6">
                  <div className="glass rounded-2xl p-6">
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Icon name="Gift" size={24} color="#FFD700" />
                      What You Get
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Icon name="Sparkles" size={16} color="#FFD700" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">3 Free Daily Reflections</h4>
                          <p className="text-sm text-muted-foreground">
                            Start each day with scripture-based guidance
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Icon name="BookOpen" size={16} color="#FFD700" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">7-Part Response Pipeline</h4>
                          <p className="text-sm text-muted-foreground">
                            Reflection, Verse, Story, Fuel, Footsteps, Field Notes, Soul-Anchor
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Icon name="Gem" size={16} color="#FFD700" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">"My Gold Mine" History</h4>
                          <p className="text-sm text-muted-foreground">
                            Save and revisit your spiritual insights anytime
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Icon name="Shield" size={16} color="#FFD700" />
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">Crisis Support</h4>
                          <p className="text-sm text-muted-foreground">
                            Immediate resources when you need them most
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Premium Upgrade */}
                  <div className="glass rounded-2xl p-6 border border-primary/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Icon name="Crown" size={24} color="#FFD700" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          Premium Available
                        </h3>
                        <p className="text-sm text-primary">7-day free trial</p>
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <Icon name="Check" size={14} color="#10B981" />
                        20 daily reflections
                      </li>
                      <li className="flex items-center gap-2">
                        <Icon name="Check" size={14} color="#10B981" />
                        Extended field notes & journaling
                      </li>
                      <li className="flex items-center gap-2">
                        <Icon name="Check" size={14} color="#10B981" />
                        Audio text-to-speech
                      </li>
                    </ul>
                    <p className="text-lg font-semibold text-foreground">
                      $9.99<span className="text-sm text-muted-foreground font-normal">/month</span>
                    </p>
                  </div>

                  {/* Trust Signals */}
                  <div className="flex items-center justify-center gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Icon name="Lock" size={16} />
                      <span className="text-xs">SSL Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon name="Shield" size={16} />
                      <span className="text-xs">GDPR Compliant</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Registration Form */}
              <div className="order-1 lg:order-2">
                <div className="glass rounded-2xl border border-primary/20 p-6 lg:p-8">
                  <div className="mb-6">
                    <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
                      Create Your Account
                    </h2>
                    <p className="text-muted-foreground">
                      Join our community in less than 2 minutes
                    </p>
                  </div>

                  {error && (
                    <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
                      <p className="text-sm text-error">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        minLength={2}
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Password
                      </label>
                      <Input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                        minLength={6}
                        className="bg-input border-border"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        At least 6 characters
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Confirm Password
                      </label>
                      <Input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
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
                      {loading ? 'Creating Account...' : 'Create Account'}
                    </Button>
                  </form>

                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-center text-sm text-muted-foreground">
                      Already have an account?{' '}
                      <Link
                        to="/login"
                        className="text-primary hover:underline font-medium"
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>

                  <div className="mt-6 glass rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Icon name="Info" size={20} color="#FFD700" className="flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        By creating an account, you agree to our Terms of Service and Privacy Policy. 
                        Your data is protected with enterprise-grade encryption.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="mt-12 pt-8 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">
                © 2026 Go Outdoors, LLC. Lumiveta: Light for your path.
              </p>
            </footer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
