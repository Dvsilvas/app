import React from 'react';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ onSave, onShare, onListenAll, isSaved, isListening }) => {
  return (
    <div className="sticky bottom-0 bg-background/95 backdrop-blur-gentle border-t border-border p-4 -mx-4 sm:-mx-6 lg:-mx-8">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant={isSaved ? "secondary" : "default"}
            iconName={isSaved ? "Check" : "Bookmark"}
            iconPosition="left"
            onClick={onSave}
            className="flex-1"
          >
            {isSaved ? "Saved" : "Save Reflection"}
          </Button>
          
          <Button
            variant="outline"
            iconName="Share2"
            iconPosition="left"
            onClick={onShare}
            className="flex-1"
          >
            Share
          </Button>
          
          <Button
            variant="outline"
            iconName={isListening ? "Square" : "Volume2"}
            iconPosition="left"
            onClick={onListenAll}
            loading={isListening}
            className="flex-1"
          >
            {isListening ? "Stop" : "Listen to All"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ActionButtons;