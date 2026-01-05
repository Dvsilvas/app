import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustMetrics = [
  { icon: 'Users', value: '50,000+', label: 'Active Users' },
  { icon: 'Star', value: '4.9/5', label: 'User Rating' },
  { icon: 'Shield', value: '100%', label: 'Secure & Private' }];


  const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Community Member',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c9672ea0-1763299011055.png",
    avatarAlt: 'Professional headshot of Caucasian woman with shoulder-length brown hair wearing light blue blouse',
    quote: 'This platform has been a blessing during my darkest moments. The biblical guidance feels personal and truly uplifting.'
  },
  {
    name: 'David Thompson',
    role: 'Premium Subscriber',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18d854688-1763295573707.png",
    avatarAlt: 'Professional headshot of African American man with short black hair wearing navy suit and tie',
    quote: 'The daily reflections have transformed my spiritual journey. I feel more connected to my faith than ever before.'
  }];


  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {trustMetrics?.map((metric, index) =>
        <div key={index} className="text-center p-4 rounded-lg bg-card border border-border">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <Icon name={metric?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div className="font-heading font-semibold text-lg text-foreground">
              {metric?.value}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {metric?.label}
            </div>
          </div>
        )}
      </div>
      <div className="space-y-4">
        {testimonials?.map((testimonial, index) =>
        <div key={index} className="bg-card rounded-lg p-4 border border-border">
            <div className="flex items-start gap-3 mb-3">
              <img
              src={testimonial?.avatar}
              alt={testimonial?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" />

              <div>
                <div className="font-medium text-foreground text-sm">
                  {testimonial?.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {testimonial?.role}
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground italic leading-relaxed">
              "{testimonial?.quote}"
            </p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-center gap-4 pt-4">
        <div className="flex items-center gap-2">
          <Icon name="Lock" size={16} color="var(--color-success)" />
          <span className="text-xs text-muted-foreground">SSL Encrypted</span>
        </div>
        <div className="w-px h-4 bg-border" />
        <div className="flex items-center gap-2">
          <Icon name="Shield" size={16} color="var(--color-success)" />
          <span className="text-xs text-muted-foreground">GDPR Compliant</span>
        </div>
      </div>
    </div>);

};

export default TrustSignals;