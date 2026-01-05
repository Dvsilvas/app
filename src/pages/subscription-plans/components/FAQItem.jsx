import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-muted transition-colors duration-250"
      >
        <span className="font-heading font-medium text-foreground pr-4">
          {question}
        </span>
        <Icon 
          name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
          size={20} 
          className="flex-shrink-0"
        />
      </button>
      {isOpen && (
        <div className="px-4 pb-4 text-muted-foreground leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
};

export default FAQItem;