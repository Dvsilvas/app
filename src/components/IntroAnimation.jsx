import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroAnimation = ({ onComplete }) => {
  const [showAnimation, setShowAnimation] = useState(true);

  useEffect(() => {
    // Check if animation has been shown before
    const hasSeenIntro = sessionStorage.getItem('lumiveta_intro_seen');
    if (hasSeenIntro) {
      setShowAnimation(false);
      onComplete?.();
      return;
    }

    // Auto complete after 3.5 seconds
    const timer = setTimeout(() => {
      setShowAnimation(false);
      sessionStorage.setItem('lumiveta_intro_seen', 'true');
      onComplete?.();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!showAnimation) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-[#0A0E1A] flex items-center justify-center"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative w-80 h-40">
          {/* Dashed Dirt Path */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 320 160"
            fill="none"
          >
            <motion.path
              d="M 20 130 Q 80 100 140 110 Q 200 120 260 90 Q 300 70 300 60"
              stroke="rgba(139, 115, 85, 0.6)"
              strokeWidth="3"
              strokeDasharray="8 8"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </svg>

          {/* Gold Lantern */}
          <motion.div
            className="absolute"
            initial={{ x: 20, y: 100, opacity: 0 }}
            animate={{ 
              x: [20, 80, 140, 200, 260],
              y: [100, 80, 90, 70, 50],
              opacity: [0, 1, 1, 1, 1]
            }}
            transition={{ 
              duration: 3,
              ease: "easeInOut",
              times: [0, 0.25, 0.5, 0.75, 1]
            }}
          >
            {/* Lantern SVG */}
            <svg width="32" height="48" viewBox="0 0 32 48" className="lantern-glow">
              {/* Lantern top hook */}
              <path
                d="M 16 0 L 16 8"
                stroke="#DAA520"
                strokeWidth="2"
                fill="none"
              />
              {/* Lantern top cap */}
              <rect x="10" y="8" width="12" height="4" fill="#DAA520" rx="1" />
              {/* Lantern body */}
              <rect x="8" y="12" width="16" height="24" fill="none" stroke="#FFD700" strokeWidth="2" rx="2" />
              {/* Inner glow */}
              <rect x="10" y="14" width="12" height="20" fill="rgba(255, 215, 0, 0.3)" rx="1" />
              {/* Flame */}
              <motion.ellipse
                cx="16"
                cy="24"
                rx="4"
                ry="6"
                fill="#FFD700"
                animate={{ 
                  ry: [6, 7, 5, 6],
                  opacity: [1, 0.8, 1, 0.9]
                }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
              {/* Lantern bottom */}
              <rect x="10" y="36" width="12" height="4" fill="#DAA520" rx="1" />
            </svg>

            {/* Light glow effect */}
            <motion.div
              className="absolute -inset-4 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%)' }}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>

          {/* Lumiveta Text */}
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <h1 className="font-heading text-4xl font-bold text-gold-gradient">
              Lumiveta
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Light for your path
            </p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default IntroAnimation;
