import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      title: 'SSL Secured',
      description: 'Bank-level encryption'
    },
    {
      icon: 'Lock',
      title: 'Privacy Protected',
      description: 'Your data is safe'
    },
    {
      icon: 'CheckCircle',
      title: 'Verified Secure',
      description: 'PCI DSS compliant'
    },
    {
      icon: 'Award',
      title: 'Faith Community',
      description: 'Trusted by thousands'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {badges?.map((badge, index) => (
        <div 
          key={index}
          className="flex flex-col items-center text-center p-4 bg-card rounded-lg border border-border"
        >
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <Icon name={badge?.icon} size={20} color="var(--color-primary)" />
          </div>
          <p className="font-medium text-sm text-foreground mb-1">
            {badge?.title}
          </p>
          <p className="text-xs text-muted-foreground">
            {badge?.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default TrustBadges;