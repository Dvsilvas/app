import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ReflectionHistory = () => {
  const navigate = useNavigate();
  const { isPremium, user } = useAuth();
  const [reflections, setReflections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, saved
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const itemsPerPage = 10;

  useEffect(() => {
    loadReflections();
  }, [currentPage]);

  const loadReflections = async () => {
    setLoading(true);
    try {
      const data = await api.getReflectionHistory(itemsPerPage, (currentPage - 1) * itemsPerPage);
      setReflections(data.reflections || []);
      setTotal(data.total || 0);
    } catch (error) {
      console.error('Error loading reflections:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this reflection?')) return;
    
    try {
      await api.deleteReflection(id);
      setReflections(prev => prev.filter(r => r.id !== id));
      setTotal(prev => prev - 1);
    } catch (error) {
      console.error('Error deleting reflection:', error);
    }
  };

  const filteredReflections = reflections.filter(r => {
    const matchesSearch = searchQuery === '' || 
      r.user_input?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.response?.verse?.reference?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filter === 'all' || (filter === 'saved' && r.is_saved);
    
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(total / itemsPerPage);

  // Check if subscription is ending soon
  const subscriptionEndDate = user?.subscription_end_date ? new Date(user.subscription_end_date) : null;
  const daysUntilRenewal = subscriptionEndDate 
    ? Math.ceil((subscriptionEndDate - new Date()) / (1000 * 60 * 60 * 24))
    : null;
  const showRenewalNotice = isPremium && daysUntilRenewal && daysUntilRenewal <= 3;

  return (
    <>
      <Helmet>
        <title>My Gold Mine - Lumiveta</title>
        <meta name="description" content="Browse your saved spiritual reflections and guidance history" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="font-heading font-bold text-3xl lg:text-4xl text-gold-gradient mb-2">
                      My Gold Mine
                    </h1>
                    <p className="text-muted-foreground">
                      Your collection of spiritual guidance and reflections
                    </p>
                  </div>
                  <Button
                    variant="default"
                    onClick={() => navigate('/main-dashboard')}
                    className="hidden sm:flex gold-glow"
                  >
                    <Icon name="Plus" size={18} className="mr-2" />
                    New Reflection
                  </Button>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="Gem" size={16} color="#FFD700" />
                  <span>{total} total reflections</span>
                  {isPremium && (
                    <>
                      <span className="text-border">•</span>
                      <div className="flex items-center gap-1">
                        <Icon name="Crown" size={14} color="#FFD700" />
                        <span className="text-primary">Premium Member</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Renewal Notice */}
              {showRenewalNotice && (
                <div className="mb-6 p-4 glass border border-warning/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Icon name="Clock" size={20} color="#FFD700" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">
                        <strong>Renewing Soon!</strong> Your subscription renews in {daysUntilRenewal} day{daysUntilRenewal !== 1 ? 's' : ''}.
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate('/account-settings')}
                    >
                      Manage
                    </Button>
                  </div>
                </div>
              )}

              {/* Search & Filters */}
              <div className="mb-6 flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Icon 
                    name="Search" 
                    size={18} 
                    color="#94A3B8" 
                    className="absolute left-3 top-1/2 -translate-y-1/2" 
                  />
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search reflections..."
                    className="pl-10 bg-input"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filter === 'all'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilter('saved')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filter === 'saved'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name="Bookmark" size={14} className="inline mr-1" />
                    Saved
                  </button>
                </div>
              </div>

              {/* Reflections List */}
              {loading ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Loading your gold...</p>
                </div>
              ) : filteredReflections.length === 0 ? (
                <div className="text-center py-12 glass rounded-2xl">
                  <Icon name="Inbox" size={48} color="#94A3B8" className="mx-auto mb-4" />
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    {searchQuery || filter !== 'all' ? 'No reflections found' : 'No reflections yet'}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {searchQuery || filter !== 'all' 
                      ? 'Try adjusting your search or filters'
                      : 'Start by sharing what\'s on your heart'}
                  </p>
                  {!searchQuery && filter === 'all' && (
                    <Button
                      variant="default"
                      onClick={() => navigate('/main-dashboard')}
                      className="gold-glow"
                    >
                      <Icon name="Plus" size={18} className="mr-2" />
                      Create First Reflection
                    </Button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredReflections.map((reflection) => (
                    <div
                      key={reflection.id}
                      className="bento-item group cursor-pointer"
                      onClick={() => navigate('/reflection-response', { state: { reflectionData: reflection } })}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Icon name="Gem" size={24} color="#FFD700" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <p className="text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                              {reflection.user_input}
                            </p>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {reflection.is_saved && (
                                <span className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                                  <Icon name="Bookmark" size={12} />
                                  Saved
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {reflection.response?.verse && (
                            <p className="text-sm text-muted-foreground mb-2">
                              <Icon name="BookOpen" size={12} className="inline mr-1" />
                              {reflection.response.verse.reference}
                            </p>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Icon name="Calendar" size={12} />
                              {new Date(reflection.created_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </div>
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(reflection.id);
                              }}
                              className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-error transition-all"
                            >
                              <Icon name="Trash2" size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    <Icon name="ChevronLeft" size={16} />
                  </Button>
                  
                  <span className="px-4 text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <Icon name="ChevronRight" size={16} />
                  </Button>
                </div>
              )}

              {/* Mobile New Reflection Button */}
              <Button
                variant="default"
                fullWidth
                onClick={() => navigate('/main-dashboard')}
                className="sm:hidden mt-6 gold-glow"
              >
                <Icon name="Plus" size={18} className="mr-2" />
                New Reflection
              </Button>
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
    </>
  );
};

export default ReflectionHistory;
