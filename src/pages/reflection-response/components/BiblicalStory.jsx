import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BiblicalStory = ({ story, onListen }) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
            <Icon name="Scroll" size={20} color="var(--color-secondary)" />
          </div>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            Biblical Story
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Volume2"
          iconPosition="left"
          onClick={() => onListen('story')}
        >
          Listen
        </Button>
      </div>
      <div className="bg-background rounded-lg p-5">
        <h3 className="font-heading font-medium text-lg text-foreground mb-3">
          {story?.title}
        </h3>
        <p className="text-foreground leading-relaxed whitespace-pre-line">
          {story?.content}
        </p>
        <p className="text-sm font-medium text-secondary mt-4">
          {story?.reference}
        </p>
      </div>
    </div>
  );
};

export default BiblicalStory;