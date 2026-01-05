import React from 'react';
import Icon from '../../../components/AppIcon';

const GroundingExercises = ({ exercises }) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
          <Icon name="Wind" size={20} color="var(--color-secondary)" />
        </div>
        <h2 className="font-heading font-semibold text-xl text-foreground">
          Grounding Exercises
        </h2>
      </div>
      <div className="space-y-4">
        {exercises?.map((exercise, index) => (
          <div key={index} className="bg-background rounded-lg p-4">
            <div className="flex items-start gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Icon name={exercise?.icon} size={16} color="var(--color-secondary)" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-medium text-foreground mb-2">
                  {exercise?.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exercise?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroundingExercises;