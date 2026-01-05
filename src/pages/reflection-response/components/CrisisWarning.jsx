import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CrisisWarning = ({ onViewResources }) => {
  return (
    <div className="bg-error/10 border-2 border-error rounded-xl p-6 mb-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-error/20 flex items-center justify-center flex-shrink-0">
          <Icon name="AlertCircle" size={24} color="var(--color-error)" />
        </div>
        <div className="flex-1">
          <h2 className="font-heading font-semibold text-xl text-foreground mb-2">
            We're Concerned About Your Safety
          </h2>
          <p className="text-foreground leading-relaxed mb-4">
            Your message suggests you may be experiencing a crisis. Please know that you're not alone, and immediate professional help is available 24/7.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a
              href="tel:988"
              className="flex items-center gap-3 bg-error text-error-foreground rounded-lg p-4 hover:bg-error/90 transition-colors duration-250"
            >
              <Icon name="Phone" size={20} />
              <div>
                <p className="font-semibold">Suicide & Crisis Lifeline</p>
                <p className="text-sm opacity-90">Call or Text 988</p>
              </div>
            </a>
            
            <a
              href="tel:911"
              className="flex items-center gap-3 bg-error text-error-foreground rounded-lg p-4 hover:bg-error/90 transition-colors duration-250"
            >
              <Icon name="AlertCircle" size={20} />
              <div>
                <p className="font-semibold">Emergency Services</p>
                <p className="text-sm opacity-90">Call 911</p>
              </div>
            </a>
          </div>

          <Button
            variant="outline"
            onClick={onViewResources}
            iconName="ExternalLink"
            iconPosition="right"
            className="w-full sm:w-auto"
          >
            View More Crisis Resources
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CrisisWarning;