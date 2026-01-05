import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionSection = ({ user }) => {
  const navigate = useNavigate();
  const isPremium = user?.subscriptionStatus === 'premium';
  const dailyUsageCount = user?.dailyUsageCount || 0;
  const maxDailyUsage = 5;
  const nextBillingDate = user?.nextBillingDate || '2025-01-12';
  const subscriptionPrice = user?.subscriptionPrice || 9.99;

  const features = {
    free: [
      { text: 'One reflection per day', available: true },
      { text: 'Bible verses and stories', available: true },
      { text: 'Basic encouragement', available: true },
      { text: 'Daily snippet notifications', available: true },
      { text: 'Unlimited reflections', available: false },
      { text: 'Practical tips & resources', available: false },
      { text: 'Full daily reflections', available: false },
      { text: 'Journaling prompts', available: false }
    ],
    premium: [
      { text: 'Unlimited daily reflections', available: true },
      { text: 'Bible verses and stories', available: true },
      { text: 'Personalized encouragement', available: true },
      { text: 'Practical tips & resources', available: true },
      { text: 'Full daily reflection notifications', available: true },
      { text: 'Journaling prompts', available: true },
      { text: 'Grounding exercises', available: true },
      { text: 'Priority support', available: true }
    ]
  };

  const currentFeatures = isPremium ? features?.premium : features?.free;

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name={isPremium ? "Crown" : "CreditCard"} size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">Subscription Plan</h2>
            <p className="text-sm text-muted-foreground">
              {isPremium ? 'Premium Member' : 'Free Plan'}
            </p>
          </div>
        </div>
        {isPremium && (
          <div className="px-3 py-1 bg-accent/10 rounded-full">
            <span className="text-sm font-medium text-accent">Active</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="bg-background rounded-lg p-6 mb-6 border border-border">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-1">
                {isPremium ? 'Premium Plan' : 'Free Plan'}
              </h3>
              <p className="text-muted-foreground">
                {isPremium 
                  ? 'Unlimited access to all features' :'Limited daily reflections'}
              </p>
            </div>
            {isPremium && (
              <div className="text-right">
                <p className="text-2xl font-heading font-bold text-foreground">
                  ${subscriptionPrice}
                </p>
                <p className="text-sm text-muted-foreground">per month</p>
              </div>
            )}
          </div>

          {!isPremium && (
            <div className="bg-muted rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Daily Usage</span>
                <span className="text-sm font-caption text-muted-foreground">
                  {dailyUsageCount} / {maxDailyUsage}
                </span>
              </div>
              <div className="w-full bg-background rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(dailyUsageCount / maxDailyUsage) * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            {currentFeatures?.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                  feature?.available ? 'bg-success/10' : 'bg-muted'
                }`}>
                  <Icon 
                    name={feature?.available ? "Check" : "X"} 
                    size={14} 
                    color={feature?.available ? "var(--color-success)" : "var(--color-muted-foreground)"} 
                  />
                </div>
                <span className={`text-sm ${
                  feature?.available ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {feature?.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {isPremium ? (
          <div className="space-y-4">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Calendar" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground mb-1">Next Billing Date</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(nextBillingDate)?.toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => navigate('/subscription-plans')}
              iconName="Settings"
              iconPosition="left"
              fullWidth
            >
              Manage Subscription
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Sparkles" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">
                    Upgrade to Premium
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Get unlimited reflections, practical tips, and full daily notifications
                  </p>
                </div>
              </div>
            </div>

            <Button
              variant="default"
              onClick={() => navigate('/subscription-plans')}
              iconName="Crown"
              iconPosition="left"
              fullWidth
            >
              Upgrade to Premium
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionSection;