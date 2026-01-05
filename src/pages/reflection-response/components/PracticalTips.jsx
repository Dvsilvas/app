import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PracticalTips = ({ tips, onListen, isPremium }) => {
  if (!isPremium) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent/10 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
            </div>
            <h2 className="font-heading font-semibold text-xl text-foreground">
              Practical Tips & Resources
            </h2>
          </div>
          
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Icon name="Crown" size={32} color="var(--color-accent)" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              Premium Feature
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Unlock practical tips, resources, and actionable guidance to help you navigate your journey with faith-based wisdom.
            </p>
            <Button variant="default" iconName="Crown" iconPosition="left">
              Upgrade to Premium
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
          </div>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Practical Tips & Resources
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Volume2"
          iconPosition="left"
          onClick={() => onListen('tips')}
        >
          Listen
        </Button>
      </div>
      <div className="space-y-3">
        {tips?.map((tip, index) => (
          <div key={index} className="bg-background rounded-lg p-4 flex gap-3">
            <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sm font-semibold text-accent">{index + 1}</span>
            </div>
            <p className="text-foreground leading-relaxed flex-1">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PracticalTips;