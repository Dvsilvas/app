import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReflectionInput = ({ onSubmit, disabled, remainingReflections, isPremium }) => {
  const [input, setInput] = useState('');
  const [charCount, setCharCount] = useState(0);
  const maxChars = 1000;

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    if (value?.length <= maxChars) {
      setInput(value);
      setCharCount(value?.length);
    }
  };

  const handleSubmit = () => {
    if (input?.trim()?.length >= 10) {
      onSubmit(input);
      setInput('');
      setCharCount(0);
    }
  };

  const canSubmit = input?.trim()?.length >= 10 && !disabled;

  return (
    <div className="bg-card rounded-2xl shadow-gentle border border-border p-6 lg:p-8">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Icon name="Heart" size={24} color="var(--color-primary)" />
        </div>
        <div className="flex-1">
          <h2 className="font-heading font-semibold text-xl text-foreground mb-2">
            Share What's on Your Heart Today
          </h2>
          <p className="text-sm text-muted-foreground">
            Tell us about your struggles, worries, or what you're going through. We're here to provide biblical guidance and encouragement.
          </p>
        </div>
      </div>
      <div className="relative mb-4">
        <textarea
          value={input}
          onChange={handleInputChange}
          placeholder="I'm feeling overwhelmed with work stress and anxiety about the future..."
          disabled={disabled}
          className="w-full min-h-[180px] px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-250 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <div className="absolute bottom-3 right-3 text-xs text-muted-foreground font-caption">
          {charCount}/{maxChars}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {!isPremium && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg">
              <Icon name="Zap" size={16} color="var(--color-accent)" />
              <span className="text-sm font-caption text-muted-foreground">
                {remainingReflections} reflection{remainingReflections !== 1 ? 's' : ''} remaining today
              </span>
            </div>
          )}
          {isPremium && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-lg">
              <Icon name="Crown" size={16} color="var(--color-accent)" />
              <span className="text-sm font-caption text-accent">
                Unlimited reflections
              </span>
            </div>
          )}
        </div>

        <Button
          variant="default"
          size="lg"
          onClick={handleSubmit}
          disabled={!canSubmit}
          iconName="Send"
          iconPosition="right"
          className="w-full sm:w-auto"
        >
          Get Guidance
        </Button>
      </div>
      {input?.trim()?.length > 0 && input?.trim()?.length < 10 && (
        <div className="mt-4 flex items-start gap-2 px-4 py-3 bg-warning/10 border border-warning/20 rounded-lg">
          <Icon name="Info" size={16} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
          <p className="text-sm text-warning">
            Please share at least 10 characters to receive meaningful guidance.
          </p>
        </div>
      )}
    </div>
  );
};

export default ReflectionInput;