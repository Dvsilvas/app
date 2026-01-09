import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../../components/Header';
import CrisisOverlay from '../../components/CrisisOverlay';
import VoiceInput from '../../components/VoiceInput';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ReflectionResponse = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isPremium } = useAuth();
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [reflectionData, setReflectionData] = useState(null);
  const [openAccordion, setOpenAccordion] = useState('verse'); // Only one open at a time
  const [fieldNotes, setFieldNotes] = useState({});

  useEffect(() => {
    const data = location?.state?.reflectionData;
    if (!data) {
      navigate('/main-dashboard');
      return;
    }
    
    // Handle both direct response and stored reflection format
    const responseData = data.response || data;
    
    // field_notes prompts come from the LLM response (array of strings)
    // user's journal entries are stored in a separate object
    const journalPrompts = responseData.field_notes || [];
    const userJournalEntries = (typeof data.field_notes === 'object' && !Array.isArray(data.field_notes)) 
      ? data.field_notes 
      : {};
    
    setReflectionData({
      id: data.id,
      userInput: data.user_input || data.userInput,
      ...responseData,
      field_notes: Array.isArray(journalPrompts) ? journalPrompts : [],
      is_saved: data.is_saved
    });
    setFieldNotes(userJournalEntries);
    setIsSaved(data.is_saved || false);
  }, [location, navigate]);

  const toggleAccordion = (section) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  const handleSave = async () => {
    if (!reflectionData?.id) return;
    
    try {
      await api.saveReflection(reflectionData.id, fieldNotes);
      setIsSaved(true);
    } catch (error) {
      console.error('Error saving reflection:', error);
    }
  };

  const handleFieldNoteChange = (promptIndex, value) => {
    setFieldNotes(prev => ({
      ...prev,
      [`prompt_${promptIndex}`]: value
    }));
  };

  const handleListen = (text) => {
    if (!('speechSynthesis' in window)) return;

    if (isListening) {
      window.speechSynthesis.cancel();
      setIsListening(false);
    } else {
      setIsListening(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsListening(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const AccordionItem = ({ id, title, icon, children, alwaysVisible = false }) => {
    const isOpen = openAccordion === id || alwaysVisible;
    
    return (
      <div className="bento-item overflow-hidden">
        <button
          onClick={() => !alwaysVisible && toggleAccordion(id)}
          className="w-full flex items-center justify-between"
          disabled={alwaysVisible}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Icon name={icon} size={20} color="#FFD700" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground">
              {title}
            </h3>
            {alwaysVisible && (
              <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                Always Visible
              </span>
            )}
          </div>
          {!alwaysVisible && (
            <Icon 
              name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
              size={20} 
              color="#94A3B8" 
            />
          )}
        </button>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-border">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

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
    <>
      <Helmet>
        <title>Your Reflection - Lumiveta</title>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-24 pb-24 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Back Button */}
            <div className="mb-6">
              <Button
                variant="ghost"
                onClick={() => navigate('/main-dashboard')}
              >
                <Icon name="ArrowLeft" size={18} className="mr-2" />
                Back to Dashboard
              </Button>
            </div>

            {/* Title */}
            <div className="mb-8">
              <h1 className="font-heading font-bold text-3xl text-gold-gradient mb-2">
                Your Light Has Arrived
              </h1>
              <p className="text-muted-foreground">
                Scripture-grounded guidance for your journey
              </p>
            </div>

            {/* Crisis Warning */}
            {reflectionData?.is_crisis && (
              <div className="mb-6 p-4 glass border border-error/30 rounded-xl">
                <div className="flex items-start gap-3">
                  <Icon name="AlertTriangle" size={24} color="#EF4444" />
                  <div>
                    <h3 className="font-semibold text-error mb-1">Crisis Support Available</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      We've detected you may be going through a difficult time.
                    </p>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setShowCrisisOverlay(true)}
                    >
                      View Crisis Resources
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* User Input Display */}
            <div className="bento-item mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon name="User" size={20} color="#94A3B8" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">You shared:</p>
                  <p className="text-foreground">{reflectionData.userInput}</p>
                </div>
              </div>
            </div>

            {/* 7-Part Pipeline */}
            <div className="space-y-4">
              {/* 1. Reflection */}
              <AccordionItem id="reflection" title="Reflection" icon="Heart">
                <p className="text-foreground leading-relaxed">
                  {reflectionData.reflection}
                </p>
              </AccordionItem>

              {/* 2. Verse (Seam) - Always Visible */}
              <AccordionItem id="verse" title="The Seam (Scripture)" icon="BookOpen" alwaysVisible>
                <div className="bg-primary/10 rounded-xl p-6 border border-primary/20">
                  <blockquote className="text-lg text-foreground italic mb-3">
                    "{reflectionData.verse?.text}"
                  </blockquote>
                  <p className="text-sm text-primary font-medium">
                    — {reflectionData.verse?.reference} ({reflectionData.verse?.translation || 'NIV'})
                  </p>
                </div>
                <button
                  onClick={() => handleListen(reflectionData.verse?.text)}
                  className="mt-3 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon name={isListening ? 'VolumeX' : 'Volume2'} size={16} />
                  {isListening ? 'Stop' : 'Listen'}
                </button>
              </AccordionItem>

              {/* 3. Story (Map) - Always Visible */}
              <AccordionItem id="story" title="The Map (Biblical Story)" icon="Map" alwaysVisible>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">{reflectionData.story?.title}</h4>
                    <span className="text-xs text-muted-foreground">
                      ({reflectionData.story?.reference})
                    </span>
                  </div>
                  <p className="text-foreground leading-relaxed">
                    {reflectionData.story?.content}
                  </p>
                </div>
              </AccordionItem>

              {/* 4. Fuel */}
              <AccordionItem id="fuel" title="Fuel (Encouragement)" icon="Flame">
                <p className="text-foreground leading-relaxed">
                  {reflectionData.fuel}
                </p>
              </AccordionItem>

              {/* 5. Footsteps */}
              <AccordionItem id="footsteps" title="Footsteps (Action Steps)" icon="Footprints">
                <ul className="space-y-3">
                  {reflectionData.footsteps?.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">{index + 1}</span>
                      </div>
                      <span className="text-foreground">{step}</span>
                    </li>
                  ))}
                </ul>
              </AccordionItem>

              {/* 6. Field Notes (Journaling) */}
              <AccordionItem id="fieldnotes" title="Field Notes (Journaling)" icon="PenTool">
                <p className="text-sm text-muted-foreground mb-4">
                  Take time to reflect and journal your thoughts:
                </p>
                <div className="space-y-4">
                  {reflectionData.field_notes?.map((prompt, index) => (
                    <div key={index} className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        {prompt}
                      </label>
                      <div className="relative">
                        <textarea
                          value={fieldNotes[`prompt_${index}`] || ''}
                          onChange={(e) => handleFieldNoteChange(index, e.target.value)}
                          placeholder="Write or speak your thoughts..."
                          rows={3}
                          className="w-full p-3 pr-12 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                        {/* Voice Input for Journaling */}
                        <div className="absolute right-2 top-2">
                          <VoiceInput
                            onTranscript={(text) => handleFieldNoteChange(index, (fieldNotes[`prompt_${index}`] || '') + ' ' + text)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionItem>

              {/* 7. Soul-Anchor */}
              <AccordionItem id="soulanchor" title="Soul-Anchor (Prayer)" icon="Anchor">
                <div className="bg-primary/5 rounded-xl p-6 border border-primary/10 text-center">
                  <Icon name="Sparkles" size={24} color="#FFD700" className="mx-auto mb-3" />
                  <p className="text-foreground italic leading-relaxed">
                    {reflectionData.soul_anchor}
                  </p>
                </div>
              </AccordionItem>
            </div>

            {/* Professional Help Notice */}
            <div className="mt-8 glass rounded-xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon name="Info" size={20} color="#94A3B8" />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground mb-2">
                    Remember: Professional Help is Available
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    While faith-based guidance can provide comfort and direction, it's important to seek 
                    professional help when needed. Consider speaking with a licensed counselor or therapist 
                    who can provide personalized support for your specific situation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Fixed Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 glass border-t border-border p-4">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => handleListen(
                    `${reflectionData.reflection}. ${reflectionData.verse?.text}. ${reflectionData.fuel}`
                  )}
                >
                  <Icon name={isListening ? 'VolumeX' : 'Volume2'} size={18} />
                  <span className="hidden sm:inline ml-2">
                    {isListening ? 'Stop' : 'Listen All'}
                  </span>
                </Button>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    alert('Link copied!');
                  }}
                >
                  <Icon name="Share2" size={18} />
                  <span className="hidden sm:inline ml-2">Share</span>
                </Button>
                
                <Button
                  variant="default"
                  onClick={handleSave}
                  disabled={isSaved}
                  className={isSaved ? '' : 'gold-glow'}
                >
                  <Icon name={isSaved ? 'Check' : 'Gem'} size={18} />
                  <span className="ml-2">
                    {isSaved ? 'Stored!' : 'Store the Gold'}
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <CrisisOverlay
          isVisible={showCrisisOverlay}
          onClose={() => setShowCrisisOverlay(false)}
        />
      </div>
    </>
  );
};

export default ReflectionResponse;
