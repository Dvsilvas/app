import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DailyReflectionCard = ({ reflection, onListen, onSave }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaved, setIsSaved] = useState(reflection?.isSaved || false);

  const handleListen = () => {
    setIsPlaying(!isPlaying);
    onListen?.(reflection);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    onSave?.(reflection);
  };

  if (!reflection) {
    return (
      <div className="bg-card rounded-2xl shadow-gentle border border-border p-6 lg:p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
            <Icon name="BookOpen" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
            No Daily Reflection Yet
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Share what's on your heart above to receive your personalized biblical guidance for today.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl shadow-gentle border border-border overflow-hidden">
      <div className="bg-primary/5 px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name="Sparkles" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                Today's Reflection
              </h3>
              <p className="text-xs text-muted-foreground font-caption">
                {new Date()?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSave}
            iconName={isSaved ? "BookmarkCheck" : "Bookmark"}
          />
        </div>
      </div>
      <div className="p-6 lg:p-8 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Book" size={18} color="var(--color-primary)" />
            <h4 className="font-heading font-semibold text-foreground">
              Biblical Verse
            </h4>
          </div>
          <div className="bg-background rounded-lg p-4 border-l-4 border-primary">
            <p className="text-foreground leading-relaxed mb-2">
              "{reflection?.verse?.text}"
            </p>
            <p className="text-sm text-muted-foreground font-caption">
              — {reflection?.verse?.reference}
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Scroll" size={18} color="var(--color-secondary)" />
            <h4 className="font-heading font-semibold text-foreground">
              Biblical Story
            </h4>
          </div>
          <div className="bg-background rounded-lg p-4">
            <p className="text-foreground leading-relaxed">
              {reflection?.story}
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Heart" size={18} color="var(--color-accent)" />
            <h4 className="font-heading font-semibold text-foreground">
              Encouragement
            </h4>
          </div>
          <div className="bg-background rounded-lg p-4">
            <p className="text-foreground leading-relaxed">
              {reflection?.encouragement}
            </p>
          </div>
        </div>

        {reflection?.tips && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Icon name="Lightbulb" size={18} color="var(--color-success)" />
              <h4 className="font-heading font-semibold text-foreground">
                Practical Tips
              </h4>
              <div className="px-2 py-0.5 bg-accent/10 rounded text-xs font-caption text-accent">
                Premium
              </div>
            </div>
            <div className="bg-background rounded-lg p-4">
              <ul className="space-y-2">
                {reflection?.tips?.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4 border-t border-border">
          <Button
            variant="outline"
            onClick={handleListen}
            iconName={isPlaying ? "Pause" : "Volume2"}
            iconPosition="left"
            className="flex-1"
          >
            {isPlaying ? 'Pause' : 'Listen'}
          </Button>
          <Button
            variant="outline"
            iconName="Share2"
            iconPosition="left"
            className="flex-1"
          >
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DailyReflectionCard;