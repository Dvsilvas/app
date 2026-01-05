import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UsageIndicator = ({ isPremium, dailyCount, maxDaily, subscriptionEndDate }) => {
  const percentage = isPremium ? 100 : (dailyCount / maxDaily) * 100;
  const remaining = maxDaily - dailyCount;

  if (isPremium) {
    return (
      <div className="bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl shadow-gentle border border-accent/30 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <Icon name="Crown" size={24} color="var(--color-accent)" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                Premium Member
              </h3>
              <p className="text-sm text-muted-foreground font-caption">
                Unlimited reflections
              </p>
            </div>
          </div>
          <div className="px-3 py-1 bg-accent/20 rounded-full">
            <span className="text-xs font-semibold text-accent">ACTIVE</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subscription expires</span>
            <span className="font-medium text-foreground">
              {new Date(subscriptionEndDate)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-accent/20">
            <div className="text-center">
              <div className="text-2xl font-heading font-bold text-accent mb-1">∞</div>
              <div className="text-xs text-muted-foreground">Daily Reflections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-bold text-accent mb-1">✓</div>
              <div className="text-xs text-muted-foreground">Premium Features</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl shadow-gentle border border-border p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon name="Zap" size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              Daily Usage
            </h3>
            <p className="text-sm text-muted-foreground font-caption">
              Free plan
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Reflections today</span>
            <span className="font-medium text-foreground">
              {dailyCount} / {maxDaily}
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500 ease-gentle"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {remaining === 0 ? (
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
            <div className="flex items-start gap-2 mb-3">
              <Icon name="AlertCircle" size={18} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning mb-1">
                  Daily limit reached
                </p>
                <p className="text-xs text-muted-foreground">
                  Upgrade to Premium for unlimited reflections
                </p>
              </div>
            </div>
            <Link to="/subscription-plans">
              <Button variant="default" size="sm" className="w-full" iconName="Crown" iconPosition="left">
                Upgrade to Premium
              </Button>
            </Link>
          </div>
        ) : (
          <div className="bg-muted rounded-lg p-4">
            <p className="text-sm text-foreground mb-3">
              {remaining} reflection{remaining !== 1 ? 's' : ''} remaining today
            </p>
            <Link to="/subscription-plans">
              <Button variant="outline" size="sm" className="w-full">
                Unlock unlimited access
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default UsageIndicator;