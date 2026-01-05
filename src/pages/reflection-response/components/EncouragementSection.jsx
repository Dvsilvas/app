import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EncouragementSection = ({ encouragement, onListen }) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Icon name="Heart" size={20} color="var(--color-accent)" />
          </div>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Words of Encouragement
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Volume2"
          iconPosition="left"
          onClick={() => onListen('encouragement')}
        >
          Listen
        </Button>
      </div>

      <div className="bg-background rounded-lg p-5">
        <p className="text-foreground leading-relaxed whitespace-pre-line">
          {encouragement}
        </p>
      </div>
    </div>
  );
};

export default EncouragementSection;