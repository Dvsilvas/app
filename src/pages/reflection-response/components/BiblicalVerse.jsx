import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BiblicalVerse = ({ verses, onListen }) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="BookOpen" size={20} color="var(--color-primary)" />
          </div>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Biblical Verses
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Volume2"
          iconPosition="left"
          onClick={() => onListen('verses')}
        >
          Listen
        </Button>
      </div>
      <div className="space-y-4">
        {verses?.map((verse, index) => (
          <div key={index} className="bg-background rounded-lg p-4 border-l-4 border-primary">
            <p className="text-foreground leading-relaxed mb-3 italic">
              "{verse?.text}"
            </p>
            <p className="text-sm font-medium text-primary">
              {verse?.reference}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BiblicalVerse;