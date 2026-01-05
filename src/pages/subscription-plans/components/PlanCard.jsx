import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlanCard = ({ 
  plan, 
  isCurrentPlan, 
  onSelectPlan, 
  billingFrequency 
}) => {
  const isPremium = plan.id === 'premium';
  const price = billingFrequency === 'annual' ? plan.annualPrice : plan.monthlyPrice;
  const savings = billingFrequency === 'annual' ? plan.annualSavings : 0;

  return (
    <div className={`relative bg-card rounded-2xl border-2 transition-all duration-300 ${
      isPremium 
        ? 'border-accent shadow-gentle scale-105' 
        : 'border-border hover:border-primary/30'
    } ${isCurrentPlan ? 'ring-2 ring-primary ring-offset-2' : ''}`}>
      {isPremium && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground rounded-full text-sm font-medium">
          Most Popular
        </div>
      )}

      {isCurrentPlan && (
        <div className="absolute -top-4 right-4 px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
          Current Plan
        </div>
      )}

      <div className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isPremium ? 'bg-accent/20' : 'bg-primary/10'
          }`}>
            <Icon 
              name={plan.icon} 
              size={24} 
              color={isPremium ? 'var(--color-accent)' : 'var(--color-primary)'} 
            />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-2xl text-foreground">
              {plan.name}
            </h3>
            <p className="text-sm text-muted-foreground">{plan.tagline}</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="font-heading font-bold text-4xl text-foreground">
              ${price}
            </span>
            <span className="text-muted-foreground">
              /{billingFrequency === 'annual' ? 'year' : 'month'}
            </span>
          </div>
          {savings > 0 && (
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-success/10 text-success rounded-md text-sm">
              <Icon name="TrendingDown" size={14} />
              <span>Save ${savings}/year</span>
            </div>
          )}
        </div>

        <p className="text-foreground mb-6 leading-relaxed">
          {plan.description}
        </p>

        <Button
          variant={isPremium ? 'default' : 'outline'}
          fullWidth
          onClick={() => onSelectPlan(plan.id)}
          disabled={isCurrentPlan}
          className="mb-6"
        >
          {isCurrentPlan ? 'Current Plan' : plan.ctaText}
        </Button>

        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Features Included
          </p>
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                feature.included 
                  ? isPremium ? 'bg-accent/20' : 'bg-primary/10' : 'bg-muted'
              }`}>
                <Icon 
                  name={feature.included ? 'Check' : 'X'} 
                  size={14} 
                  color={feature.included 
                    ? isPremium ? 'var(--color-accent)' : 'var(--color-primary)'
                    : 'var(--color-muted-foreground)'
                  } 
                />
              </div>
              <span className={`text-sm ${
                feature.included ? 'text-foreground' : 'text-muted-foreground line-through'
              }`}>
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanCard;