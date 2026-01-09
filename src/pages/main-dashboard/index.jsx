import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import CrisisOverlay from '../../components/CrisisOverlay';
import LanternLoader from '../../components/LanternLoader';
import VoiceInput from '../../components/VoiceInput';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const MainDashboard = () => {
  const navigate = useNavigate();
  const { user, isPremium, refreshUser } = useAuth();
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [userInput, setUserInput] = useState('');
  const [recentReflections, setRecentReflections] = useState([]);
  const [settings, setSettings] = useState({});
  const [showLimitWarning, setShowLimitWarning] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [historyData, settingsData] = await Promise.all([
        api.getReflectionHistory(5, 0),
        api.getPublicSettings()
      ]);
      setRecentReflections(historyData.reflections || []);
      setSettings(settingsData);
    } catch (err) {
      console.error('Error loading data:', err);
    }
  };

  // Check for crisis keywords
  const detectCrisis = (text) => {
    const crisisKeywords = [
      'suicide', 'kill myself', 'end my life', 'want to die', 'self-harm',
      'hurt myself', 'cutting', 'overdose', 'no reason to live', 'better off dead',
      'suicidal', 'harm myself', 'ending it all', '988', '911'
    ];
    return crisisKeywords.some(keyword => text?.toLowerCase()?.includes(keyword));
  };

  const handleReflectionSubmit = async (e) => {
    e.preventDefault();
    
    if (!userInput.trim()) return;

    // Check for crisis keywords first
    if (detectCrisis(userInput)) {
      setShowCrisisOverlay(true);
      return;
    }

    // Check usage limit
    const usage = user?.usage;
    if (usage && usage.remaining <= 0) {
      setError('Daily limit reached. Upgrade to Premium for 20 daily reflections!');
      return;
    }

    // Show warning if low on usage
    if (usage && usage.remaining === 1 && !isPremium) {
      setShowLimitWarning(true);
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const reflectionData = await api.generateReflection(userInput);

      if (reflectionData.is_crisis) {
        setShowCrisisOverlay(true);
        setIsSubmitting(false);
        return;
      }

      // Refresh user to update usage
      await refreshUser();

      // Navigate to response page
      navigate('/reflection-response', {
        state: { reflectionData }
      });
    } catch (err) {
      console.error('Error generating reflection:', err);
      if (err.message?.includes('Daily limit')) {
        setError('Daily limit reached. Upgrade to Premium for more reflections!');
      } else {
        setError(err.message || 'Unable to generate reflection. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const usage = user?.usage || { used: 0, limit: 3, remaining: 3 };
  const firstName = user?.name?.split(' ')?.[0] || 'Friend';

  // Show full-screen lantern loader when submitting
  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 pt-24 pb-16">
          <div className="max-w-2xl mx-auto">
            <div className="bento-item flex flex-col items-center justify-center py-16">
              <LanternLoader 
                message="Receiving your light..." 
                size="large" 
              />
              <p className="text-sm text-muted-foreground mt-6 text-center max-w-md">
                We're preparing scripture-grounded guidance just for you. 
                This may take a moment...
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CrisisOverlay
        isVisible={showCrisisOverlay}
        onClose={() => setShowCrisisOverlay(false)}
      />

      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-2">
              Welcome back, <span className="text-gold-gradient">{firstName}</span>
            </h1>
            <p className="text-muted-foreground">
              Share your heart and receive biblical guidance for today's journey
            </p>
          </div>

          {/* Low Light Warning */}
          {showLimitWarning && !isPremium && (
            <div className="mb-6 p-4 glass border border-warning/30 rounded-xl">
              <div className="flex items-center gap-3">
                <Icon name="AlertTriangle" size={20} color="#FFD700" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    <strong>Low on light!</strong> You have {usage.remaining} reflection remaining today.
                  </p>
                </div>
                <Button 
                  variant="default" 
                  size="sm"
                  onClick={() => navigate('/subscription-plans')}
                >
                  Upgrade
                </Button>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Icon name="AlertCircle" size={20} color="#EF4444" className="flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-error">{error}</p>
                  {error.includes('limit') && (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => navigate('/subscription-plans')}
                      className="mt-2"
                    >
                      View Premium Plans
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Bento Grid Layout */}
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Main Input Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Reflection Input Card */}
              <div className="bento-item">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Icon name="Feather" size={24} color="#FFD700" />
                  </div>
                  <div>
                    <h2 className="font-heading font-semibold text-xl text-foreground">
                      What's on your heart today?
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Share your thoughts, struggles, or questions
                    </p>
                  </div>
                </div>

                <form onSubmit={handleReflectionSubmit}>
                  <div className="relative">
                    <textarea
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      placeholder="I'm feeling anxious about my future and need guidance..."
                      rows={4}
                      className="w-full p-4 pr-14 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      disabled={isSubmitting}
                    />
                    {/* Voice Input Button */}
                    <div className="absolute right-3 top-3">
                      <VoiceInput
                        onTranscript={(text) => setUserInput(prev => prev + ' ' + text)}
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <p className="text-xs text-muted-foreground flex items-center gap-2">
                      <Icon name="Mic" size={12} />
                      Voice input available
                    </p>
                    <Button
                      type="submit"
                      variant="default"
                      disabled={isSubmitting || !userInput.trim()}
                      className="gold-glow"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                          Receiving Light...
                        </>
                      ) : (
                        <>
                          <Icon name="Sparkles" size={18} className="mr-2" />
                          Receive Guidance
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>

              {/* Recent Reflections */}
              <div className="bento-item">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Icon name="Gem" size={20} color="#FFD700" />
                    </div>
                    <h3 className="font-heading font-semibold text-lg text-foreground">
                      Recent Gold
                    </h3>
                  </div>
                  <button
                    onClick={() => navigate('/history')}
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    View All
                    <Icon name="ArrowRight" size={14} />
                  </button>
                </div>

                {recentReflections.length > 0 ? (
                  <div className="space-y-3">
                    {recentReflections.slice(0, 3).map((reflection) => (
                      <button
                        key={reflection.id}
                        onClick={() => navigate('/reflection-response', { state: { reflectionData: reflection } })}
                        className="w-full text-left p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                      >
                        <p className="text-sm text-foreground line-clamp-2 mb-2">
                          {reflection.user_input}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Icon name="Calendar" size={12} />
                          {new Date(reflection.created_at).toLocaleDateString()}
                          {reflection.is_saved && (
                            <span className="flex items-center gap-1 text-primary">
                              <Icon name="Bookmark" size={12} />
                              Saved
                            </span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Icon name="Inbox" size={40} color="#94A3B8" className="mx-auto mb-3" />
                    <p className="text-muted-foreground">No reflections yet</p>
                    <p className="text-sm text-muted-foreground">
                      Start by sharing what's on your heart above
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="space-y-6">
              {/* Usage Card */}
              <div className="bento-item">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    {isPremium ? (
                      <Icon name="Crown" size={20} color="#FFD700" />
                    ) : (
                      <Icon name="Sparkles" size={20} color="#FFD700" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">
                      {isPremium ? 'Premium Member' : 'Daily Light'}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {isPremium ? 'Unlimited guidance' : 'Free tier'}
                    </p>
                  </div>
                </div>

                {!isPremium && (
                  <>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Reflections today</span>
                        <span className="text-foreground font-medium">
                          {usage.used} / {usage.limit}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${(usage.used / usage.limit) * 100}%` }}
                        />
                      </div>
                    </div>
                    <Button
                      variant="default"
                      fullWidth
                      onClick={() => navigate('/subscription-plans')}
                      className="gold-glow"
                    >
                      <Icon name="Crown" size={16} className="mr-2" />
                      Upgrade to Premium
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mt-2">
                      7-day free trial • $9.99/mo
                    </p>
                  </>
                )}

                {isPremium && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Icon name="Check" size={14} color="#10B981" />
                      20 daily reflections
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Icon name="Check" size={14} color="#10B981" />
                      Full 7-part pipeline
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <Icon name="Check" size={14} color="#10B981" />
                      Field Notes journaling
                    </div>
                    {user?.subscription_end_date && (
                      <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                        Renews: {new Date(user.subscription_end_date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="bento-item">
                <h3 className="font-heading font-semibold text-foreground mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => navigate('/history')}
                    className="w-full flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <Icon name="Gem" size={18} color="#FFD700" />
                    <span className="text-sm text-foreground">My Gold Mine</span>
                  </button>
                  <button
                    onClick={() => navigate('/account-settings')}
                    className="w-full flex items-center gap-3 p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <Icon name="Settings" size={18} color="#94A3B8" />
                    <span className="text-sm text-foreground">Account Settings</span>
                  </button>
                </div>
              </div>

              {/* Privacy Card */}
              <div className="bento-item">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="Shield" size={20} color="#10B981" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      Your Privacy Matters
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Your reflections are private and encrypted. We never share your personal information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 Go Outdoors, LLC. Lumiveta: Light for your path.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MainDashboard;
