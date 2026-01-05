import React from 'react';
import Icon from '../../../components/AppIcon';

const UserInputDisplay = ({ userInput, timestamp }) => {
  return (
    <div className="bg-muted rounded-xl p-6 border border-border">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="MessageSquare" size={16} color="var(--color-primary)" />
        </div>
        <h3 className="font-heading font-medium text-foreground">Your Reflection</h3>
      </div>
      <p className="text-foreground leading-relaxed mb-2">{userInput}</p>
      <p className="text-xs text-muted-foreground">
        {new Date(timestamp)?.toLocaleDateString('en-US', { 
          month: 'long', 
          day: 'numeric', 
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </p>
    </div>
  );
};

export default UserInputDisplay;