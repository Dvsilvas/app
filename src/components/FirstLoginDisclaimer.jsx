import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';
import Button from './ui/Button';

const FirstLoginDisclaimer = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="glass max-w-lg w-full rounded-2xl p-6 md:p-8 border border-primary/30"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Icon name="Heart" size={32} color="#FFD700" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
              Welcome to Lumiveta
            </h2>
            <p className="text-muted-foreground">
              Light for your path
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="glass rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Info" size={20} color="#FFD700" className="flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-foreground mb-1">Important Disclaimer</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Lumiveta provides faith-based guidance and spiritual encouragement using AI technology. 
                    Our responses are grounded in Christian scripture (NIV, KJV, ESV) and designed to 
                    offer comfort and reflection.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass rounded-lg p-4 border-warning/30 border">
              <div className="flex items-start gap-3">
                <Icon name="AlertTriangle" size={20} color="#FFD700" className="flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-foreground mb-1">Not a Substitute for Professional Care</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This app is <strong>not</strong> a replacement for professional mental health care, 
                    medical advice, or licensed counseling. If you're experiencing a crisis, please 
                    contact a mental health professional or call <strong className="text-primary">988</strong> (Suicide & Crisis Lifeline).
                  </p>
                </div>
              </div>
            </div>

            <div className="glass rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Shield" size={20} color="#10B981" className="flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-medium text-foreground mb-1">Your Privacy Matters</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Your reflections and personal data are encrypted and secure. We never share your 
                    information with third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="default"
            fullWidth
            onClick={onClose}
            className="gold-glow"
          >
            I Understand - Continue
          </Button>

          <p className="text-xs text-center text-muted-foreground mt-4">
            By continuing, you acknowledge that you have read and understood this disclaimer.
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FirstLoginDisclaimer;
