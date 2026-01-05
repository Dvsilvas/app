import React from 'react';
import Icon from '../../../components/AppIcon';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: 'Heart',
      title: 'Personalized Guidance',
      description: 'Receive faith-based support tailored to your unique struggles and spiritual journey'
    },
    {
      icon: 'BookOpen',
      title: 'Biblical Wisdom',
      description: 'Access relevant scripture verses and inspiring biblical stories for every situation'
    },
    {
      icon: 'Shield',
      title: 'Safe & Confidential',
      description: 'Your reflections and struggles remain private with enterprise-grade security'
    },
    {
      icon: 'Bell',
      title: 'Daily Encouragement',
      description: 'Get uplifting notifications and reminders to support your spiritual growth'
    },
    {
      icon: 'Save',
      title: 'Save Your Journey',
      description: 'Bookmark meaningful reflections and track your spiritual progress over time'
    },
    {
      icon: 'Crown',
      title: 'Premium Features',
      description: 'Upgrade for unlimited reflections, practical tips, and exclusive resources'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center lg:text-left">
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-3">
          Why Join Our Community?
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Join thousands finding comfort, guidance, and hope through faith-based AI support
        </p>
      </div>
      <div className="grid gap-4">
        {benefits?.map((benefit, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-250"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name={benefit?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="font-heading font-medium text-foreground mb-1">
                {benefit?.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
        <div className="flex items-start gap-3">
          <Icon name="Sparkles" size={24} color="var(--color-accent)" className="flex-shrink-0" />
          <div>
            <h3 className="font-heading font-medium text-foreground mb-2">
              Start Your Free Journey Today
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Begin with one free daily reflection. Experience the power of faith-based guidance before upgrading to premium for unlimited access and advanced features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;