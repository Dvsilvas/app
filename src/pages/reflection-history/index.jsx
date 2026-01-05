import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ReflectionCard from './components/ReflectionCard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import EmptyState from './components/EmptyState';
import BulkActions from './components/BulkActions';
import PaginationControls from './components/PaginationControls';

const ReflectionHistory = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    dateRange: 'all',
    type: 'all',
    savedStatus: 'all'
  });
  const [filterExpanded, setFilterExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReflections, setSelectedReflections] = useState([]);
  const itemsPerPage = 9;

  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    subscriptionStatus: "premium",
    dailyUsageCount: 0
  };

  const mockReflections = [
    {
      id: 1,
      title: "Finding Peace in Anxiety",
      preview: "I\'ve been struggling with overwhelming anxiety about my job situation. The uncertainty is keeping me up at night and I feel paralyzed by fear of the future.",
      verseReference: "Philippians 4:6-7",
      fullResponse: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.\n\nRemember that God's peace surpasses human understanding. Your anxiety is valid, but you don't have to carry it alone.",
      date: "2025-12-11T10:30:00",
      type: "anxiety",
      isSaved: true
    },
    {
      id: 2,
      title: "Healing from Heartbreak",
      preview: "My relationship ended unexpectedly and I'm devastated. I feel lost and question if I'll ever find love again. The pain feels unbearable.",
      verseReference: "Psalm 147:3",
      fullResponse: "He heals the brokenhearted and binds up their wounds.\n\nGod sees your pain and is close to you in this season of heartbreak. Healing takes time, but you are not alone in your suffering.",
      date: "2025-12-10T14:15:00",
      type: "relationships",
      isSaved: false
    },
    {
      id: 3,
      title: "Struggling with Depression",
      preview: "I\'ve been feeling empty and hopeless for weeks. Getting out of bed feels impossible and I\'ve lost interest in things I used to enjoy.",
      verseReference: "Psalm 34:18",
      fullResponse: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.\n\nYour feelings are valid, and God is near to you even when you feel distant. Consider reaching out to a mental health professional alongside your faith journey.",
      date: "2025-12-09T09:45:00",
      type: "depression",
      isSaved: true
    },
    {
      id: 4,
      title: "Career Direction Confusion",
      preview: "I'm at a crossroads in my career and don't know which path to take. I'm afraid of making the wrong decision and disappointing everyone.",
      verseReference: "Proverbs 3:5-6",
      fullResponse: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.\n\nGod has a plan for your career journey. Trust His guidance and take one step at a time.",
      date: "2025-12-08T16:20:00",
      type: "guidance",
      isSaved: false
    },
    {
      id: 5,
      title: "Family Conflict Resolution",
      preview: "There's tension between me and my parents over life choices. I love them but feel misunderstood and judged constantly.",
      verseReference: "Ephesians 4:2-3",
      fullResponse: "Be completely humble and gentle; be patient, bearing with one another in love. Make every effort to keep the unity of the Spirit through the bond of peace.\n\nFamily relationships require patience and grace. Seek understanding while maintaining healthy boundaries.",
      date: "2025-12-07T11:00:00",
      type: "relationships",
      isSaved: true
    },
    {
      id: 6,
      title: "Doubting My Faith",
      preview: "I've been questioning my beliefs lately and feel guilty about it. I wonder if God is disappointed in me for having doubts.",
      verseReference: "Mark 9:24",
      fullResponse: "Immediately the boy's father exclaimed, 'I do believe; help me overcome my unbelief!'\n\nDoubt is a natural part of faith. God welcomes your honest questions and will meet you in your seeking.",
      date: "2025-12-06T13:30:00",
      type: "faith",
      isSaved: false
    },
    {
      id: 7,
      title: "Grateful for Small Blessings",
      preview: "Today I want to thank God for the simple things - morning coffee, a friend's text, sunshine through my window. These small moments matter.",
      verseReference: "1 Thessalonians 5:18",
      fullResponse: "Give thanks in all circumstances; for this is God's will for you in Christ Jesus.\n\nYour gratitude honors God. Recognizing His presence in small moments cultivates a heart of thankfulness.",
      date: "2025-12-05T08:15:00",
      type: "gratitude",
      isSaved: true
    },
    {
      id: 8,
      title: "Financial Stress and Worry",
      preview: "Bills are piling up and I don't know how I'll make ends meet this month. The financial pressure is affecting my sleep and relationships.",
      verseReference: "Matthew 6:25-26",
      fullResponse: "Therefore I tell you, do not worry about your life, what you will eat or drink; or about your body, what you will wear. Is not life more than food, and the body more than clothes? Look at the birds of the air; they do not sow or reap or store away in barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?\n\nGod knows your needs. While taking practical steps, trust that He will provide.",
      date: "2025-12-04T19:45:00",
      type: "anxiety",
      isSaved: false
    },
    {
      id: 9,
      title: "Loneliness in New City",
      preview: "I moved to a new city for work and feel completely isolated. I haven\'t made friends yet and miss my old community deeply.",
      verseReference: "Deuteronomy 31:6",
      fullResponse: "Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you.\n\nTransitions are difficult, but God is with you in this new season. Take small steps to build community.",
      date: "2025-12-03T15:20:00",
      type: "guidance",
      isSaved: true
    },
    {
      id: 10,
      title: "Forgiving Someone Who Hurt Me",
      preview: "Someone I trusted betrayed me and I'm struggling to forgive them. The anger and hurt feel justified but also exhausting.",
      verseReference: "Colossians 3:13",
      fullResponse: "Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you.\n\nForgiveness is a process, not a single moment. It's for your healing as much as theirs.",
      date: "2025-12-02T12:00:00",
      type: "relationships",
      isSaved: false
    },
    {
      id: 11,
      title: "Health Diagnosis Fear",
      preview: "I received concerning test results and I'm terrified about what comes next. The uncertainty about my health is overwhelming.",
      verseReference: "Isaiah 41:10",
      fullResponse: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.\n\nGod is your strength in this uncertain time. Lean on Him and your support system.",
      date: "2025-12-01T10:30:00",
      type: "anxiety",
      isSaved: true
    },
    {
      id: 12,
      title: "Purpose and Meaning Search",
      preview: "I feel like I'm just going through the motions of life without real purpose. What is God's plan for me? How do I find meaning?",
      verseReference: "Jeremiah 29:11",
      fullResponse: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.\n\nGod has a unique purpose for your life. Seek Him and He will reveal it step by step.",
      date: "2025-11-30T14:45:00",
      type: "faith",
      isSaved: true
    }
  ];

  const filterReflections = () => {
    let filtered = [...mockReflections];

    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(r => 
        r?.title?.toLowerCase()?.includes(query) ||
        r?.preview?.toLowerCase()?.includes(query) ||
        r?.verseReference?.toLowerCase()?.includes(query)
      );
    }

    if (filters?.type !== 'all') {
      filtered = filtered?.filter(r => r?.type === filters?.type);
    }

    if (filters?.savedStatus === 'saved') {
      filtered = filtered?.filter(r => r?.isSaved);
    } else if (filters?.savedStatus === 'unsaved') {
      filtered = filtered?.filter(r => !r?.isSaved);
    }

    if (filters?.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();

      switch (filters?.dateRange) {
        case 'today':
          filterDate?.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate?.setDate(now?.getDate() - 7);
          break;
        case 'month':
          filterDate?.setMonth(now?.getMonth() - 1);
          break;
        case 'quarter':
          filterDate?.setMonth(now?.getMonth() - 3);
          break;
        case 'year':
          filterDate?.setFullYear(now?.getFullYear() - 1);
          break;
        default:
          break;
      }

      if (filters?.dateRange !== 'all') {
        filtered = filtered?.filter(r => new Date(r.date) >= filterDate);
      }
    }

    return filtered;
  };

  const filteredReflections = filterReflections();
  const totalPages = Math.ceil(filteredReflections?.length / itemsPerPage);
  const paginatedReflections = filteredReflections?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      dateRange: 'all',
      type: 'all',
      savedStatus: 'all'
    });
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    console.log('Deleting reflection:', id);
  };

  const handleExport = async () => {
    console.log('Exporting reflections:', selectedReflections);
    return new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const hasActiveFilters = filters?.dateRange !== 'all' || 
                          filters?.type !== 'all' || 
                          filters?.savedStatus !== 'all' || 
                          searchQuery !== '';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <>
      <Helmet>
        <title>Reflection History - You're Not Alone</title>
        <meta name="description" content="Browse and manage your saved spiritual guidance sessions and personal faith journey reflections." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header user={mockUser} onLogout={handleLogout} />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="font-heading font-semibold text-3xl lg:text-4xl text-foreground mb-2">
                      My Reflections
                    </h1>
                    <p className="text-muted-foreground">
                      Your personal faith journey and spiritual guidance history
                    </p>
                  </div>
                  <Button
                    variant="default"
                    onClick={() => navigate('/main-dashboard')}
                    iconName="Plus"
                    iconPosition="left"
                    className="hidden sm:flex"
                  >
                    New Reflection
                  </Button>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon name="BookOpen" size={16} />
                  <span>{filteredReflections?.length} total reflections</span>
                  {mockUser?.subscriptionStatus === 'premium' && (
                    <>
                      <span className="text-border">•</span>
                      <div className="flex items-center gap-1">
                        <Icon name="Crown" size={14} color="var(--color-accent)" />
                        <span className="text-accent">Premium Member</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                  <FilterPanel
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={handleClearFilters}
                    isExpanded={filterExpanded}
                    onToggleExpand={() => setFilterExpanded(!filterExpanded)}
                  />
                </div>

                <div className="lg:col-span-3">
                  <div className="mb-6">
                    <SearchBar
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                      resultCount={filteredReflections?.length}
                    />
                  </div>

                  {paginatedReflections?.length === 0 ? (
                    <EmptyState
                      hasFilters={hasActiveFilters}
                      onClearFilters={handleClearFilters}
                    />
                  ) : (
                    <>
                      <div className="grid gap-6 mb-8">
                        {paginatedReflections?.map(reflection => (
                          <ReflectionCard
                            key={reflection?.id}
                            reflection={reflection}
                            onDelete={handleDelete}
                            isPremium={mockUser?.subscriptionStatus === 'premium'}
                          />
                        ))}
                      </div>

                      <PaginationControls
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                      />
                    </>
                  )}
                </div>
              </div>

              <Button
                variant="default"
                onClick={() => navigate('/main-dashboard')}
                iconName="Plus"
                iconPosition="left"
                fullWidth
                className="sm:hidden mt-6"
              >
                New Reflection
              </Button>
            </div>
          </div>
        </main>

        <BulkActions
          selectedCount={selectedReflections?.length}
          onExport={handleExport}
          onClearSelection={() => setSelectedReflections([])}
          isPremium={mockUser?.subscriptionStatus === 'premium'}
        />
      </div>
    </>
  );
};

export default ReflectionHistory;