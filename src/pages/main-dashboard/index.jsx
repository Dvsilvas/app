import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import CrisisOverlay from '../../components/CrisisOverlay';
import ReflectionInput from './components/ReflectionInput';
import DailyReflectionCard from './components/DailyReflectionCard';
import UsageIndicator from './components/UsageIndicator';
import RecentReflections from './components/RecentReflections';
import QuickActions from './components/QuickActions';
import PremiumFeatures from './components/PremiumFeatures';
import { generateReflectionResponse, detectCrisis } from '../../services/reflectionService';

const MainDashboard = () => {
  const navigate = useNavigate();
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const mockUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    subscriptionStatus: "premium",
    subscriptionEndDate: "2025-06-12",
    dailyUsageCount: 0,
    maxDailyUsage: 1,
  };

  const mockTodayReflection = {
    id: 1,
    date: new Date()?.toISOString(),
    verse: {
      text: "Cast all your anxiety on him because he cares for you.",
      reference: "1 Peter 5:7"
    },
    story: "When Peter wrote this letter, he was addressing believers facing persecution and hardship. He reminded them that God's care is personal and constant. Just as a shepherd watches over each sheep, God watches over you with tender concern. Your worries matter to Him, and He invites you to release them into His capable hands.",
    encouragement: "You don't have to carry your burdens alone. God sees your struggles with work stress and anxiety about the future. He's not distant or unconcerned—He's intimately aware of every detail that weighs on your heart. When you feel overwhelmed, remember that His strength is available to you. Take a moment to breathe deeply and acknowledge His presence with you right now.",
    tips: [
      "Start each morning with a 5-minute prayer, specifically naming your worries and releasing them to God",
      "Create a 'worry journal' where you write down anxieties and revisit them later to see how God has worked",
      "Practice the 4-7-8 breathing technique when anxiety rises: breathe in for 4 counts, hold for 7, exhale for 8",
      "Set boundaries at work by establishing clear start and end times for your workday",
      "Connect with a trusted friend or counselor to talk through your concerns"
    ],
    isSaved: false
  };

  const mockRecentReflections = [
    {
      id: 2,
      title: "Finding Peace in Uncertainty",
      date: "2025-12-11",
      preview: "When facing difficult decisions, remember that God's wisdom is available to guide you through every choice...",
      verse: {
        reference: "James 1:5"
      },
      isSaved: true,
      hasTips: true
    },
    {
      id: 3,
      title: "Overcoming Fear and Doubt",
      date: "2025-12-10",
      preview: "Fear is a natural human emotion, but it doesn't have to control your life. God's perfect love casts out all fear...",
      verse: {
        reference: "1 John 4:18"
      },
      isSaved: true,
      hasTips: true
    },
    {
      id: 4,
      title: "Strength in Weakness",
      date: "2025-12-09",
      preview: "Your struggles don't define your worth. In fact, God's power is made perfect in your weakness...",
      verse: {
        reference: "2 Corinthians 12:9"
      },
      isSaved: false,
      hasTips: true
    }
  ];

  const handleReflectionSubmit = async (input) => {
    // Check for crisis keywords first (immediate response)
    if (detectCrisis(input)) {
      setShowCrisisOverlay(true);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Generate AI-powered reflection response
      const isPremium = mockUser?.subscriptionStatus === 'premium';
      const reflectionData = await generateReflectionResponse(input, isPremium);

      // Check if AI detected a crisis situation
      if (reflectionData?.isCrisis) {
        setShowCrisisOverlay(true);
        setIsSubmitting(false);
        return;
      }

      // Navigate to reflection response page with AI-generated data
      navigate('/reflection-response', { 
        state: { 
          reflectionData 
        } 
      });
    } catch (err) {
      console.error('Error generating reflection:', err);
      // Show the specific error message from the service
      setError(err?.message || 'Unable to generate reflection response. Please check your internet connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleListen = (reflection) => {
    console.log('Playing audio for reflection:', reflection?.id);
  };

  const handleSave = (reflection) => {
    console.log('Saving reflection:', reflection?.id);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isPremium = mockUser?.subscriptionStatus === 'premium';
  const remainingReflections = mockUser?.maxDailyUsage - mockUser?.dailyUsageCount;

  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} onLogout={handleLogout} />
      <CrisisOverlay 
        isVisible={showCrisisOverlay} 
        onClose={() => setShowCrisisOverlay(false)} 
      />
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-2">
              Welcome back, {mockUser?.name?.split(' ')?.[0]}
            </h1>
            <p className="text-muted-foreground">
              Share your heart and receive biblical guidance for today's journey
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm text-destructive mb-2">{error}</p>
                  {error?.includes('quota exceeded') && (
                    <a 
                      href="https://platform.openai.com/account/billing" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Check your OpenAI billing
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2 space-y-6">
              <ReflectionInput
                onSubmit={handleReflectionSubmit}
                disabled={isSubmitting || (!isPremium && remainingReflections === 0)}
                remainingReflections={remainingReflections}
                isPremium={isPremium}
              />

              <DailyReflectionCard
                reflection={mockTodayReflection}
                onListen={handleListen}
                onSave={handleSave}
              />

              <RecentReflections
                reflections={mockRecentReflections}
                onViewAll={() => navigate('/reflection-history')}
              />
            </div>

            <div className="space-y-6">
              <UsageIndicator
                isPremium={isPremium}
                dailyCount={mockUser?.dailyUsageCount}
                maxDaily={mockUser?.maxDailyUsage}
                subscriptionEndDate={mockUser?.subscriptionEndDate}
              />

              <QuickActions isPremium={isPremium} />

              {isPremium && <PremiumFeatures />}

              <div className="bg-card rounded-2xl shadow-gentle border border-border p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="var(--color-primary)" viewBox="0 0 24 24">
                      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      Your Privacy Matters
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Your reflections are private and secure. We use industry-standard encryption to protect your personal information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainDashboard;