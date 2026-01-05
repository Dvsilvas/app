import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onClearFilters }) => {
  const navigate = useNavigate();

  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
          <Icon name="Search" size={40} color="var(--color-muted-foreground)" />
        </div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          No Reflections Found
        </h3>
        <p className="text-muted-foreground text-center max-w-md mb-6">
          We couldn't find any reflections matching your current filters. Try adjusting your search criteria.
        </p>
        <Button
          variant="outline"
          onClick={onClearFilters}
          iconName="X"
          iconPosition="left"
        >
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Icon name="BookOpen" size={40} color="var(--color-primary)" />
      </div>
      <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
        Start Your Faith Journey
      </h3>
      <p className="text-muted-foreground text-center max-w-md mb-6">
        You haven't created any reflections yet. Share your struggles and receive personalized biblical guidance and encouragement.
      </p>
      <Button
        variant="default"
        onClick={() => navigate('/main-dashboard')}
        iconName="Plus"
        iconPosition="left"
      >
        Create First Reflection
      </Button>
    </div>
  );
};

export default EmptyState;