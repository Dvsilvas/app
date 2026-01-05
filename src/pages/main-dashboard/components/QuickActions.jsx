import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ isPremium }) => {
  const actions = [
    {
      icon: 'History',
      label: 'View History',
      description: 'Browse past reflections',
      path: '/reflection-history',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10',
    },
    {
      icon: 'Settings',
      label: 'Account Settings',
      description: 'Manage your profile',
      path: '/account-settings',
      color: 'var(--color-secondary)',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: isPremium ? 'Crown' : 'Zap',
      label: isPremium ? 'Manage Plan' : 'Upgrade',
      description: isPremium ? 'View subscription' : 'Get unlimited access',
      path: '/subscription-plans',
      color: 'var(--color-accent)',
      bgColor: 'bg-accent/10',
    },
  ];

  return (
    <div className="bg-card rounded-2xl shadow-gentle border border-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Zap" size={20} color="var(--color-primary)" />
        <h3 className="font-heading font-semibold text-foreground">
          Quick Actions
        </h3>
      </div>
      <div className="space-y-3">
        {actions?.map((action, index) => (
          <Link
            key={index}
            to={action?.path}
            className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-all duration-250 group"
          >
            <div className={`w-12 h-12 rounded-lg ${action?.bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-250`}>
              <Icon name={action?.icon} size={24} color={action?.color} />
            </div>
            <div className="flex-1">
              <h4 className="font-heading font-medium text-foreground mb-0.5 group-hover:text-primary transition-colors duration-250">
                {action?.label}
              </h4>
              <p className="text-xs text-muted-foreground">
                {action?.description}
              </p>
            </div>
            <Icon name="ChevronRight" size={20} color="var(--color-muted-foreground)" className="group-hover:translate-x-1 transition-transform duration-250" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;