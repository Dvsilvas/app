import React from 'react';
import Icon from '../../../components/AppIcon';

const JournalingPrompts = ({ prompts }) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="PenTool" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="font-heading font-semibold text-xl text-foreground">
          Journaling Prompts
        </h2>
      </div>
      <div className="space-y-3">
        {prompts?.map((prompt, index) => (
          <div key={index} className="bg-background rounded-lg p-4 flex gap-3 hover:bg-muted transition-colors duration-250">
            <Icon name="Edit3" size={18} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <p className="text-foreground leading-relaxed">{prompt}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JournalingPrompts;