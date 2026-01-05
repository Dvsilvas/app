import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
          <Image 
            src={testimonial?.avatar} 
            alt={testimonial?.avatarAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h4 className="font-heading font-medium text-foreground">
            {testimonial?.name}
          </h4>
          <p className="text-sm text-muted-foreground">{testimonial?.role}</p>
        </div>
        <div className="flex gap-0.5">
          {[...Array(5)]?.map((_, i) => (
            <Icon 
              key={i} 
              name="Star" 
              size={16} 
              color="var(--color-accent)" 
              className="fill-current"
            />
          ))}
        </div>
      </div>
      <p className="text-foreground leading-relaxed italic">
        "{testimonial?.quote}"
      </p>
    </div>
  );
};

export default TestimonialCard;