import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SocialLogin = () => {
  const socialProviders = [
    {
      name: 'Google',
      icon: 'Mail',
      color: 'var(--color-primary)',
      action: () => console.log('Google login')
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      color: 'var(--color-primary)',
      action: () => console.log('Facebook login')
    }
  ];

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground font-caption">
            Or continue with
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {socialProviders?.map((provider) => (
          <Button
            key={provider?.name}
            variant="outline"
            onClick={provider?.action}
            className="flex items-center justify-center gap-2"
          >
            <Icon name={provider?.icon} size={18} color={provider?.color} />
            <span className="text-sm font-medium">{provider?.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SocialLogin;