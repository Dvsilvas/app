import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/Header';
import CrisisOverlay from '../../components/CrisisOverlay';
import BiblicalVerse from './components/BiblicalVerse';
import BiblicalStory from './components/BiblicalStory';
import EncouragementSection from './components/EncouragementSection';
import PracticalTips from './components/PracticalTips';
import JournalingPrompts from './components/JournalingPrompts';
import GroundingExercises from './components/GroundingExercises';
import CrisisWarning from './components/CrisisWarning';
import UserInputDisplay from './components/UserInputDisplay';
import ActionButtons from './components/ActionButtons';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { prepareTextForSpeech } from '../../services/reflectionService';

const ReflectionResponse = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [reflectionData, setReflectionData] = useState(null);

  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    subscriptionStatus: "premium",
    dailyUsageCount: 3
  };

  useEffect(() => {
    // Get reflection data from navigation state
    const data = location?.state?.reflectionData;
    
    if (!data) {
      // Redirect to dashboard if no reflection data
      navigate('/main-dashboard');
      return;
    }
    
    setReflectionData(data);
  }, [location, navigate]);

  const handleSave = () => {
    if (!reflectionData) return;
    
    setIsSaved(!isSaved);
    const savedReflections = JSON.parse(localStorage.getItem('savedReflections') || '[]');
    
    if (!isSaved) {
      savedReflections?.push({
        ...reflectionData,
        savedAt: new Date()?.toISOString()
      });
      localStorage.setItem('savedReflections', JSON.stringify(savedReflections));
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My Faith Reflection",
        text: "I found encouragement through You're Not Alone",
        url: window.location?.href
      })?.catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location?.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleListenSection = (section) => {
    if (!reflectionData || !('speechSynthesis' in window)) return;

    const text = prepareTextForSpeech(reflectionData, section);
    
    if (text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slightly slower for reflection
      utterance.pitch = 1.0;
      window.speechSynthesis?.speak(utterance);
    }
  };

  const handleListenAll = () => {
    if (!reflectionData) return;

    if (isListening) {
      window.speechSynthesis?.cancel();
      setIsListening(false);
    } else {
      setIsListening(true);
      const fullText = prepareTextForSpeech(reflectionData, 'all');
      
      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsListening(false);
      window.speechSynthesis?.speak(utterance);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Show loading state while reflection data is being set
  if (!reflectionData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your reflection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={mockUser} onLogout={handleLogout} />
      <main className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <Button
              variant="ghost"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={() => navigate('/main-dashboard')}
            >
              Back to Dashboard
            </Button>
          </div>

          <div className="mb-6">
            <h1 className="font-heading font-semibold text-3xl text-foreground mb-2">
              Your Personalized Reflection
            </h1>
            <p className="text-muted-foreground">
              Faith-based guidance tailored to your journey
            </p>
          </div>

          {reflectionData?.isCrisis && (
            <CrisisWarning onViewResources={() => setShowCrisisOverlay(true)} />
          )}

          <div className="space-y-6">
            <UserInputDisplay 
              userInput={reflectionData?.userInput}
              timestamp={reflectionData?.timestamp}
            />

            <BiblicalVerse 
              verses={reflectionData?.verses}
              onListen={() => handleListenSection('verses')}
            />

            <BiblicalStory 
              story={reflectionData?.story}
              onListen={() => handleListenSection('story')}
            />

            <EncouragementSection 
              encouragement={reflectionData?.encouragement}
              onListen={() => handleListenSection('encouragement')}
            />

            <PracticalTips 
              tips={reflectionData?.practicalTips}
              onListen={() => handleListenSection('tips')}
              isPremium={mockUser?.subscriptionStatus === 'premium'}
            />

            {mockUser?.subscriptionStatus === 'premium' && reflectionData?.journalingPrompts && (
              <JournalingPrompts prompts={reflectionData?.journalingPrompts} />
            )}

            {mockUser?.subscriptionStatus === 'premium' && reflectionData?.groundingExercises && (
              <GroundingExercises exercises={reflectionData?.groundingExercises} />
            )}

            <div className="bg-muted rounded-xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon name="Info" size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground mb-2">
                    Remember: Professional Help is Available
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    While faith-based guidance can provide comfort and direction, it's important to seek professional help when needed. Consider speaking with a licensed Christian counselor or therapist who can provide personalized support for your specific situation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <ActionButtons
        onSave={handleSave}
        onShare={handleShare}
        onListenAll={handleListenAll}
        isSaved={isSaved}
        isListening={isListening}
      />
      
      <CrisisOverlay 
        isVisible={showCrisisOverlay}
        onClose={() => setShowCrisisOverlay(false)}
      />
    </div>
  );
};

export default ReflectionResponse;