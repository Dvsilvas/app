import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PlanCard from './components/PlanCard';
import TestimonialCard from './components/TestimonialCard';
import FAQItem from './components/FAQItem';
import PaymentModal from './components/PaymentModal';
import TrustBadges from './components/TrustBadges';

const SubscriptionPlans = () => {
  const [billingFrequency, setBillingFrequency] = useState('monthly');
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [currentUserPlan] = useState('free');

  const mockUser = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    subscriptionStatus: 'free'
  };

  const plans = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Start your faith journey',
    icon: 'Heart',
    monthlyPrice: 0,
    annualPrice: 0,
    annualSavings: 0,
    description: 'Perfect for those beginning their spiritual reflection practice with daily guidance and biblical encouragement.',
    ctaText: 'Get Started Free',
    features: [
    { text: 'One daily reflection', included: true },
    { text: 'AI-powered biblical guidance', included: true },
    { text: 'Relevant Bible verses (1-2 per response)', included: true },
    { text: 'Short biblical stories', included: true },
    { text: 'Encouragement and affirmations', included: true },
    { text: 'Daily snippet notifications', included: true },
    { text: 'Crisis intervention support', included: true },
    { text: 'Save and bookmark reflections', included: true },
    { text: 'Unlimited reflections', included: false },
    { text: 'Practical tips and resources', included: false },
    { text: 'Journaling prompts', included: false },
    { text: 'Grounding exercises', included: false },
    { text: 'Full daily reflection notifications', included: false },
    { text: 'Priority support', included: false }]

  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Unlimited spiritual growth',
    icon: 'Crown',
    monthlyPrice: 9.99,
    annualPrice: 99.99,
    annualSavings: 19.89,
    description: 'Unlock unlimited access to comprehensive faith-based guidance with practical resources and personalized spiritual support.',
    ctaText: 'Upgrade to Premium',
    features: [
    { text: 'Unlimited daily reflections', included: true },
    { text: 'AI-powered biblical guidance', included: true },
    { text: 'Relevant Bible verses (1-2 per response)', included: true },
    { text: 'Short biblical stories', included: true },
    { text: 'Encouragement and affirmations', included: true },
    { text: 'Practical tips and resources', included: true },
    { text: 'Personalized journaling prompts', included: true },
    { text: 'Grounding exercises', included: true },
    { text: 'Full daily reflection notifications', included: true },
    { text: 'Text-to-speech functionality', included: true },
    { text: 'Save unlimited reflections', included: true },
    { text: 'Crisis intervention support', included: true },
    { text: 'Priority customer support', included: true },
    { text: 'Ad-free experience', included: true }]

  }];


  const testimonials = [
  {
    name: 'Pastor Michael Thompson',
    role: 'Community Faith Leader',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18b455c05-1763292276996.png",
    avatarAlt: 'Professional headshot of middle-aged Caucasian man with gray hair wearing black clergy shirt with white collar',
    quote: 'This platform has become an invaluable resource for our congregation. The biblical guidance is thoughtful, compassionate, and deeply rooted in scripture. I recommend it to anyone seeking daily spiritual encouragement.'
  },
  {
    name: 'Jennifer Martinez',
    role: 'Premium Member since 2024',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d8580d3b-1763294016344.png",
    avatarAlt: 'Warm smiling Hispanic woman with long brown hair wearing light blue blouse against neutral background',
    quote: 'The premium features have transformed my spiritual practice. The journaling prompts and grounding exercises help me process difficult emotions while staying connected to my faith. Worth every penny!'
  },
  {
    name: 'David Chen',
    role: 'Youth Ministry Coordinator',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_19a83ea47-1763296366684.png",
    avatarAlt: 'Young Asian man with short black hair and friendly smile wearing casual navy polo shirt',
    quote: 'I use this with our youth group to facilitate meaningful discussions about faith and life challenges. The AI responses are surprisingly insightful and always point back to biblical truth.'
  }];


  const faqs = [
  {
    question: 'Can I cancel my premium subscription anytime?',
    answer: 'Yes, you can cancel your premium subscription at any time. Your access will continue until the end of your current billing period, and you will not be charged again. You can downgrade to the free plan without losing your saved reflections.'
  },
  {
    question: 'What happens to my saved reflections if I downgrade?',
    answer: 'All your saved reflections remain accessible even if you downgrade to the free plan. You will still be able to view, read, and manage all previously saved content. However, you will be limited to one new reflection per day on the free plan.'
  },
  {
    question: 'Is my personal information and reflection content private?',
    answer: 'Absolutely. We take your privacy seriously. All your reflections and personal information are encrypted and stored securely. We never share your data with third parties, and your spiritual journey remains completely confidential.'
  },
  {
    question: 'How does the daily reflection limit work on the free plan?',
    answer: 'Free plan users can create one new reflection per day. This limit resets at midnight in your local timezone. Premium members enjoy unlimited reflections throughout the day without any restrictions.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover) through Stripe, as well as PayPal. All transactions are secured with bank-level encryption and PCI DSS compliance.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 30-day money-back guarantee for premium subscriptions. If you are not satisfied with your premium experience within the first 30 days, contact our support team for a full refund, no questions asked.'
  },
  {
    question: 'Can I switch between monthly and annual billing?',
    answer: 'Yes, you can switch your billing frequency at any time from your account settings. If switching from monthly to annual, you will receive a prorated credit for your remaining monthly subscription time.'
  },
  {
    question: 'Is there a discount for annual subscriptions?',
    answer: 'Yes! Annual subscriptions save you approximately 17% compared to paying monthly. You pay $99.99/year instead of $119.88 if billed monthly, saving $19.89 annually.'
  }];


  const handleSelectPlan = (planId) => {
    if (planId === 'free') {
      alert('You are already on the free plan. Enjoy your daily reflection!');
      return;
    }

    const plan = plans?.find((p) => p?.id === planId);
    setSelectedPlanForPayment(plan);
    setIsPaymentModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Subscription Plans - You're Not Alone</title>
        <meta name="description" content="Choose the perfect plan for your spiritual journey. Compare Free and Premium options with unlimited biblical guidance and practical resources." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header user={mockUser} onLogout={() => {}} />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                <Icon name="Sparkles" size={16} />
                <span>Choose Your Path</span>
              </div>
              <h1 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-4">
                Subscription Plans
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select the plan that best supports your spiritual growth journey. Start free or unlock unlimited guidance with Premium.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 mb-12">
              <button
                onClick={() => setBillingFrequency('monthly')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-250 ${
                billingFrequency === 'monthly' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground border border-border'}`
                }>

                Monthly
              </button>
              <button
                onClick={() => setBillingFrequency('annual')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-250 relative ${
                billingFrequency === 'annual' ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground border border-border'}`
                }>

                Annual
                <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-success text-success-foreground rounded-full text-xs font-medium">
                  Save 17%
                </span>
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
              {plans?.map((plan) =>
              <PlanCard
                key={plan?.id}
                plan={plan}
                isCurrentPlan={currentUserPlan === plan?.id}
                onSelectPlan={handleSelectPlan}
                billingFrequency={billingFrequency} />

              )}
            </div>

            <div className="mb-16">
              <TrustBadges />
            </div>

            <div className="mb-16">
              <div className="text-center mb-8">
                <h2 className="font-heading font-bold text-3xl text-foreground mb-3">
                  Trusted by Our Faith Community
                </h2>
                <p className="text-muted-foreground">
                  See what our members and faith leaders are saying
                </p>
              </div>
              <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {testimonials?.map((testimonial, index) =>
                <TestimonialCard key={index} testimonial={testimonial} />
                )}
              </div>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="font-heading font-bold text-3xl text-foreground mb-3">
                  Frequently Asked Questions
                </h2>
                <p className="text-muted-foreground">
                  Everything you need to know about our subscription plans
                </p>
              </div>
              <div className="space-y-3">
                {faqs?.map((faq, index) =>
                <FAQItem key={index} question={faq?.question} answer={faq?.answer} />
                )}
              </div>
            </div>

            <div className="mt-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center border border-primary/20">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Icon name="HelpCircle" size={32} color="var(--color-primary)" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-3">
                Still Have Questions?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Our support team is here to help you choose the right plan for your spiritual journey. We're available 24/7 to answer any questions.
              </p>
              <Button variant="default" iconName="Mail" iconPosition="left">
                Contact Support
              </Button>
            </div>
          </div>
        </main>

        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          selectedPlan={selectedPlanForPayment}
          billingFrequency={billingFrequency} />

      </div>
    </>);

};

export default SubscriptionPlans;