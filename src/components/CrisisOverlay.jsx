import React from 'react';
import Icon from './AppIcon';
import Button from './ui/Button';

const CrisisOverlay = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  const emergencyContacts = [
    {
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 crisis support',
      icon: 'Phone',
    },
    {
      name: 'Emergency Services',
      number: '911',
      description: 'Immediate emergency assistance',
      icon: 'AlertCircle',
    },
    {
      name: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Text-based crisis support',
      icon: 'MessageSquare',
    },
  ];

  return (
    <div className="fixed inset-0 z-[9999] bg-background/95 backdrop-blur-gentle flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-card rounded-2xl shadow-gentle border border-border overflow-hidden">
        <div className="bg-error/10 px-6 py-4 border-b border-error/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-error/20 flex items-center justify-center">
              <Icon name="Heart" size={24} color="var(--color-error)" />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-xl text-foreground">
                We're Here for You
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Your safety is our priority
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <p className="text-foreground mb-6 leading-relaxed">
            We've detected that you may be experiencing a crisis. Please know that you're not alone, 
            and immediate professional help is available. These trained counselors are ready to support you right now.
          </p>

          <div className="space-y-4 mb-6">
            {emergencyContacts?.map((contact, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-4 border border-border hover:border-primary/50 transition-colors duration-250"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon name={contact?.icon} size={20} color="var(--color-primary)" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-medium text-foreground mb-1">
                      {contact?.name}
                    </h3>
                    <p className="font-mono text-lg font-semibold text-primary mb-1">
                      {contact?.number}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {contact?.description}
                    </p>
                  </div>
                  <a
                    href={contact?.number?.includes('Text') ? '#' : `tel:${contact?.number}`}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-250 font-medium text-sm"
                  >
                    {contact?.number?.includes('Text') ? 'Text' : 'Call'}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-muted rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground leading-relaxed">
                  Professional counselors are trained to help with crisis situations. They provide confidential, 
                  compassionate support and can connect you with additional resources if needed.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Return to Reflection
            </Button>
            <Button
              variant="default"
              onClick={() => window.location.href = 'tel:988'}
              iconName="Phone"
              iconPosition="left"
              className="flex-1"
            >
              Call 988 Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrisisOverlay;