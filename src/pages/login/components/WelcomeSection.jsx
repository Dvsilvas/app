import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = () => {
  const features = [
    {
      icon: 'Heart',
      title: 'Faith-Based Guidance',
      description: 'Receive personalized biblical support for your life challenges'
    },
    {
      icon: 'BookOpen',
      title: 'Daily Reflections',
      description: 'Access inspiring verses and stories every day'
    },
    {
      icon: 'Shield',
      title: 'Safe & Confidential',
      description: 'Your reflections are private and secure'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading font-semibold text-4xl text-foreground mb-3">
          Welcome Back
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Continue your journey of faith and find comfort in biblical wisdom
        </p>
      </div>
      <div className="space-y-6">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="font-heading font-medium text-lg text-foreground mb-1">
                {feature?.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
        <div className="flex items-start gap-3">
          <Icon name="Sparkles" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-foreground leading-relaxed">
              <span className="font-medium">New to our community?</span> Join thousands finding peace and guidance through faith-based AI support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;