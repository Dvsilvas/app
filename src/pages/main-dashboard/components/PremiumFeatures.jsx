import React from 'react';
import Icon from '../../../components/AppIcon';

const PremiumFeatures = () => {
  const features = [
    {
      icon: 'BookOpen',
      title: 'Journaling Prompts',
      description: 'Guided questions to deepen your spiritual reflection and personal growth journey.',
      color: 'var(--color-primary)',
    },
    {
      icon: 'Wind',
      title: 'Grounding Exercises',
      description: 'Calming techniques and breathing exercises to help manage anxiety and stress.',
      color: 'var(--color-secondary)',
    },
    {
      icon: 'Lightbulb',
      title: 'Practical Resources',
      description: 'Actionable tips and biblical wisdom for applying faith to daily challenges.',
      color: 'var(--color-accent)',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl shadow-gentle border border-accent/30 p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
          <Icon name="Crown" size={24} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Premium Features
          </h3>
          <p className="text-sm text-muted-foreground font-caption">
            Enhanced spiritual guidance tools
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {features?.map((feature, index) => (
          <div
            key={index}
            className="bg-background/50 rounded-lg p-4 border border-accent/20 hover:border-accent/40 transition-colors duration-250"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Icon name={feature?.icon} size={20} color={feature?.color} />
              </div>
              <div className="flex-1">
                <h4 className="font-heading font-medium text-foreground mb-1">
                  {feature?.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-accent/20">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
          <p>
            These features are available with your Premium subscription to support deeper spiritual growth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PremiumFeatures;