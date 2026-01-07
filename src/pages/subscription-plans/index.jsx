import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const SubscriptionPlans = () => {
  const navigate = useNavigate();
  const { user, isPremium } = useAuth();
  const [billingFrequency, setBillingFrequency] = useState('monthly');
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await api.getPublicSettings();
      setSettings(data);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleUpgrade = async (planType) => {
    if (!settings.stripe_configured) {
      alert('Payment system is not configured yet. Please ask admin to set up Stripe.');
      return;
    }

    setLoading(true);
    try {
      const data = await api.createCheckout(planType);
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      }
    } catch (error) {
      console.error('Error creating checkout:', error);
      alert(error.message || 'Failed to start checkout');
    } finally {
      setLoading(false);
    }
  };

  const monthlyPrice = settings.monthly_price || 9.99;
  const yearlyPrice = settings.yearly_price || 107.88;
  const trialDays = settings.trial_days || 7;
  const yearlySavings = ((monthlyPrice * 12) - yearlyPrice).toFixed(2);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      tagline: 'Start your journey',
      icon: 'Sparkles',
      price: 0,
      features: [
        { text: '3 daily reflections', included: true },
        { text: '7-Part Response Pipeline', included: true },
        { text: 'Scripture (NIV, KJV, ESV)', included: true },
        { text: 'Crisis support', included: true },
        { text: 'My Gold Mine history', included: true },
        { text: '20 daily reflections', included: false },
        { text: 'Extended Field Notes', included: false },
        { text: 'Text-to-speech audio', included: false },
        { text: 'Priority support', included: false },
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      tagline: 'Unlimited light',
      icon: 'Crown',
      price: billingFrequency === 'monthly' ? monthlyPrice : yearlyPrice,
      features: [
        { text: '20 daily reflections', included: true },
        { text: '7-Part Response Pipeline', included: true },
        { text: 'Scripture (NIV, KJV, ESV)', included: true },
        { text: 'Crisis support', included: true },
        { text: 'My Gold Mine history', included: true },
        { text: 'Extended Field Notes', included: true },
        { text: 'Journaling prompts', included: true },
        { text: 'Text-to-speech audio', included: true },
        { text: 'Priority support', included: true },
      ],
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Premium Member',
      quote: 'Lumiveta has transformed my morning devotions. The 7-part responses give me so much to reflect on throughout the day.',
    },
    {
      name: 'Pastor David',
      role: 'Ministry Leader',
      quote: 'I recommend Lumiveta to my congregation. The scripture-grounded guidance is thoughtful and biblically sound.',
    },
    {
      name: 'Michael T.',
      role: 'Free Member',
      quote: 'Even the free tier provides meaningful guidance. I\'m saving up to upgrade to Premium for unlimited reflections.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Subscription Plans - Lumiveta</title>
        <meta name="description" content="Choose your Lumiveta plan. Start free with 3 daily reflections or upgrade to Premium for unlimited spiritual guidance." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              {/* Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                  <Icon name="Sparkles" size={16} />
                  <span>Choose Your Path</span>
                </div>
                <h1 className="font-heading font-bold text-4xl lg:text-5xl text-gold-gradient mb-4">
                  Illuminate Your Journey
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Select the plan that best supports your spiritual growth. Start free or unlock unlimited guidance with Premium.
                </p>
              </div>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-3 mb-12">
                <button
                  onClick={() => setBillingFrequency('monthly')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    billingFrequency === 'monthly'
                      ? 'bg-primary text-primary-foreground gold-glow'
                      : 'glass text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingFrequency('yearly')}
                  className={`px-6 py-3 rounded-lg font-medium transition-all relative ${
                    billingFrequency === 'yearly'
                      ? 'bg-primary text-primary-foreground gold-glow'
                      : 'glass text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Annual
                  <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-success text-success-foreground rounded-full text-xs font-medium">
                    Save ${yearlySavings}
                  </span>
                </button>
              </div>

              {/* Plans Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`bento-item relative ${
                      plan.id === 'premium' ? 'border-primary/50 ring-1 ring-primary/30' : ''
                    }`}
                  >
                    {plan.id === 'premium' && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        plan.id === 'premium' ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <Icon name={plan.icon} size={24} color={plan.id === 'premium' ? '#FFD700' : '#94A3B8'} />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-foreground">
                          {plan.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{plan.tagline}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-foreground">
                          ${plan.price.toFixed(2)}
                        </span>
                        {plan.price > 0 && (
                          <span className="text-muted-foreground">
                            /{billingFrequency === 'monthly' ? 'mo' : 'yr'}
                          </span>
                        )}
                      </div>
                      {plan.id === 'premium' && (
                        <p className="text-sm text-primary mt-1">
                          {trialDays}-day free trial
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Icon
                            name={feature.included ? 'Check' : 'X'}
                            size={16}
                            color={feature.included ? '#10B981' : '#64748B'}
                          />
                          <span className={feature.included ? 'text-foreground' : 'text-muted-foreground'}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {plan.id === 'free' ? (
                      <Button
                        variant="outline"
                        fullWidth
                        disabled={!isPremium}
                        onClick={() => navigate('/main-dashboard')}
                      >
                        {isPremium ? 'Current: Premium' : 'Current Plan'}
                      </Button>
                    ) : (
                      <Button
                        variant="default"
                        fullWidth
                        disabled={isPremium || loading}
                        onClick={() => handleUpgrade(billingFrequency)}
                        className="gold-glow"
                      >
                        {isPremium ? 'Current Plan' : loading ? 'Loading...' : 'Upgrade to Premium'}
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Testimonials */}
              <div className="mb-16">
                <h2 className="font-heading text-2xl font-bold text-center text-foreground mb-8">
                  Trusted by Our Community
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {testimonials.map((testimonial, idx) => (
                    <div key={idx} className="bento-item">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <Icon name="User" size={20} color="#FFD700" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{testimonial.name}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground italic">
                        "{testimonial.quote}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ Teaser */}
              <div className="text-center glass rounded-2xl p-8 border border-primary/20">
                <Icon name="HelpCircle" size={32} color="#FFD700" className="mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                  Have Questions?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Our support team is here to help you choose the right plan.
                </p>
                <Button variant="outline">
                  <Icon name="Mail" size={18} className="mr-2" />
                  Contact Support
                </Button>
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

export default SubscriptionPlans;
