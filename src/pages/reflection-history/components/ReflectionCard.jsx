import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReflectionCard = ({ reflection, onDelete, isPremium }) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handleView = () => {
    navigate('/reflection-response', { state: { reflectionId: reflection?.id } });
  };

  const handleListen = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(reflection.fullResponse);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis?.speak(utterance);
    }
  };

  const handleDelete = () => {
    onDelete(reflection?.id);
    setShowDeleteConfirm(false);
  };

  return (
    <div className="bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-250 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-caption text-muted-foreground">
                {formatDate(reflection?.date)}
              </span>
              {reflection?.isSaved && (
                <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 rounded-md">
                  <Icon name="Bookmark" size={14} color="var(--color-accent)" />
                  <span className="text-xs font-caption text-accent">Saved</span>
                </div>
              )}
            </div>
            <h3 className="font-heading font-semibold text-foreground text-lg mb-2 line-clamp-2">
              {reflection?.title}
            </h3>
            <p className={`text-muted-foreground leading-relaxed ${isExpanded ? '' : 'line-clamp-2'}`}>
              {reflection?.preview}
            </p>
            {reflection?.preview?.length > 120 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-sm text-primary hover:text-primary/80 font-medium mt-2 flex items-center gap-1"
              >
                {isExpanded ? 'Show less' : 'Show more'}
                <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
              </button>
            )}
          </div>
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon name="BookOpen" size={24} color="var(--color-primary)" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4 p-3 bg-muted rounded-lg">
          <Icon name="Book" size={16} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground">
            {reflection?.verseReference}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="default"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            onClick={handleView}
          >
            View Full
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Volume2"
            iconPosition="left"
            onClick={handleListen}
          >
            Listen
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Trash2"
            iconPosition="left"
            onClick={() => setShowDeleteConfirm(true)}
            className="text-error hover:text-error hover:bg-error/10"
          >
            Delete
          </Button>
        </div>
      </div>
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-gentle flex items-center justify-center p-4">
          <div className="bg-card rounded-xl border border-border shadow-gentle max-w-md w-full p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-error/10 flex items-center justify-center flex-shrink-0">
                <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground text-lg mb-2">
                  Delete Reflection?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  This reflection will be permanently deleted. This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                className="flex-1"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReflectionCard;