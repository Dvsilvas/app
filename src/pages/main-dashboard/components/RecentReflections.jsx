import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentReflections = ({ reflections, onViewAll }) => {
  if (!reflections || reflections?.length === 0) {
    return (
      <div className="bg-card rounded-2xl shadow-gentle border border-border p-6 lg:p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
            <Icon name="History" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
            No Saved Reflections Yet
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Your saved reflections will appear here for easy access anytime.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl shadow-gentle border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon name="History" size={20} color="var(--color-primary)" />
          <h3 className="font-heading font-semibold text-foreground">
            Recent Reflections
          </h3>
        </div>
        <Link to="/reflection-history">
          <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
            View All
          </Button>
        </Link>
      </div>
      <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
        {reflections?.map((reflection) => (
          <div
            key={reflection?.id}
            className="bg-background rounded-lg p-4 border border-border hover:border-primary/50 transition-all duration-250 cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <h4 className="font-heading font-medium text-foreground mb-1 group-hover:text-primary transition-colors duration-250">
                  {reflection?.title}
                </h4>
                <p className="text-xs text-muted-foreground font-caption">
                  {new Date(reflection.date)?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {reflection?.isSaved && (
                  <Icon name="BookmarkCheck" size={16} color="var(--color-primary)" />
                )}
                <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" className="group-hover:translate-x-1 transition-transform duration-250" />
              </div>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {reflection?.preview}
            </p>

            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-primary/10 rounded text-xs font-caption text-primary">
                {reflection?.verse?.reference}
              </div>
              {reflection?.hasTips && (
                <div className="px-2 py-1 bg-accent/10 rounded text-xs font-caption text-accent flex items-center gap-1">
                  <Icon name="Crown" size={12} />
                  Premium
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentReflections;