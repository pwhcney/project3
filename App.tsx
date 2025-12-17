import React, { useState, useMemo } from 'react';
import { VideoVector, RecommendationResult, Category } from './types';
import { MOCK_VIDEOS } from './services/dataGenerator';
import { calculateCosineSimilarity, magnitude } from './utils/math';
import SliderControl from './components/SliderControl';
import VideoCard from './components/VideoCard';
import { Flame, Users, Eye, ThumbsUp, Activity, Calculator, RefreshCw, MessageCircle, Clock, Calendar, HeartHandshake } from 'lucide-react';

const CATEGORIES: Category[] = ["All", "Gaming", "Music", "Movies", "Tech", "Vlog", "Education", "News"];

const App: React.FC = () => {
  // User Preferences State (0-10 scale)
  const [preferences, setPreferences] = useState<VideoVector>({
    popularity: 5,
    subscribers: 5,
    views: 5,
    likes: 5,
    comments: 5,
    duration: 5,
    recency: 5,
    engagement: 5,
  });

  // State to track which dimensions are active (enabled)
  const [activeDimensions, setActiveDimensions] = useState<Record<keyof VideoVector, boolean>>({
    popularity: true,
    subscribers: true,
    views: true,
    likes: true,
    comments: true,
    duration: true,
    recency: true,
    engagement: true,
  });

  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const activeKeys = useMemo(() => {
    return (Object.keys(activeDimensions) as (keyof VideoVector)[]).filter(k => activeDimensions[k]);
  }, [activeDimensions]);

  // Calculate Recommendations
  const recommendations: RecommendationResult[] = useMemo(() => {
    // 1. Filter by Category first
    const filteredVideos = selectedCategory === "All" 
      ? MOCK_VIDEOS 
      : MOCK_VIDEOS.filter(v => v.category === selectedCategory);

    // 2. Calculate Similarity using ONLY active keys
    const userMag = magnitude(preferences, activeKeys);
    
    const sorted = filteredVideos.map((video) => {
      let score = 0;
      if (userMag === 0 && activeKeys.length > 0) {
        // If dimensions are active but user set them all to 0
        score = 0; 
      } else if (activeKeys.length === 0) {
        // If no dimensions are active
        score = 0;
      } else {
        score = calculateCosineSimilarity(preferences, video.vector, activeKeys);
      }
      return { ...video, similarityScore: score };
    });

    // 3. Sort descending by score
    return sorted.sort((a, b) => b.similarityScore - a.similarityScore);
  }, [preferences, selectedCategory, activeKeys]);

  const topVideos = recommendations.slice(0, 20);

  const resetFilters = () => {
    setPreferences({ 
      popularity: 5, subscribers: 5, views: 5, likes: 5,
      comments: 5, duration: 5, recency: 5, engagement: 5
    });
    setActiveDimensions({
      popularity: true, subscribers: true, views: true, likes: true,
      comments: true, duration: true, recency: true, engagement: true
    });
  };

  const toggleDimension = (key: keyof VideoVector) => {
    setActiveDimensions(prev => ({...prev, [key]: !prev[key]}));
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f0f0f]/95 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white">
              <Activity size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Tube<span className="text-red-500">Rec</span></h1>
          </div>
          <div className="text-xs md:text-sm text-zinc-400 flex items-center gap-2">
            <span className="hidden md:inline">Cosine Similarity Recommendation Engine</span>
            <span className="bg-zinc-800 px-2 py-1 rounded border border-zinc-700 font-mono text-white">
              N={recommendations.length}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Controls (Sticky on Desktop) */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              
              <div className="space-y-2">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Calculator size={18} className="text-blue-400"/>
                  Adjust Preferences
                </h2>
                <p className="text-sm text-zinc-400">
                  Toggle criteria on/off and set weights. Disabling a criterion removes it completely from the vector calculation.
                </p>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 scrollbar-hide">
                <SliderControl 
                  label="Engagement" 
                  value={preferences.engagement} 
                  isEnabled={activeDimensions.engagement}
                  onToggle={() => toggleDimension('engagement')}
                  onChange={(v) => setPreferences(prev => ({...prev, engagement: v}))}
                  colorClass="text-pink-500"
                  icon={<HeartHandshake size={18} className="text-pink-500" />}
                />
                <SliderControl 
                  label="Popularity" 
                  value={preferences.popularity}
                  isEnabled={activeDimensions.popularity}
                  onToggle={() => toggleDimension('popularity')}
                  onChange={(v) => setPreferences(prev => ({...prev, popularity: v}))}
                  colorClass="text-red-500"
                  icon={<Flame size={18} className="text-red-500" />}
                />
                <SliderControl 
                  label="Recency" 
                  value={preferences.recency} 
                  isEnabled={activeDimensions.recency}
                  onToggle={() => toggleDimension('recency')}
                  onChange={(v) => setPreferences(prev => ({...prev, recency: v}))}
                  colorClass="text-green-400"
                  icon={<Calendar size={18} className="text-green-400" />}
                />
                <SliderControl 
                  label="Duration" 
                  value={preferences.duration} 
                  isEnabled={activeDimensions.duration}
                  onToggle={() => toggleDimension('duration')}
                  onChange={(v) => setPreferences(prev => ({...prev, duration: v}))}
                  colorClass="text-orange-400"
                  icon={<Clock size={18} className="text-orange-400" />}
                />
                <SliderControl 
                  label="Views" 
                  value={preferences.views} 
                  isEnabled={activeDimensions.views}
                  onToggle={() => toggleDimension('views')}
                  onChange={(v) => setPreferences(prev => ({...prev, views: v}))}
                  colorClass="text-blue-500"
                  icon={<Eye size={18} className="text-blue-500" />}
                />
                <SliderControl 
                  label="Subscribers" 
                  value={preferences.subscribers} 
                  isEnabled={activeDimensions.subscribers}
                  onToggle={() => toggleDimension('subscribers')}
                  onChange={(v) => setPreferences(prev => ({...prev, subscribers: v}))}
                  colorClass="text-purple-500"
                  icon={<Users size={18} className="text-purple-500" />}
                />
                <SliderControl 
                  label="Likes" 
                  value={preferences.likes} 
                  isEnabled={activeDimensions.likes}
                  onToggle={() => toggleDimension('likes')}
                  onChange={(v) => setPreferences(prev => ({...prev, likes: v}))}
                  colorClass="text-green-500"
                  icon={<ThumbsUp size={18} className="text-green-500" />}
                />
                 <SliderControl 
                  label="Comments" 
                  value={preferences.comments} 
                  isEnabled={activeDimensions.comments}
                  onToggle={() => toggleDimension('comments')}
                  onChange={(v) => setPreferences(prev => ({...prev, comments: v}))}
                  colorClass="text-yellow-400"
                  icon={<MessageCircle size={18} className="text-yellow-400" />}
                />
              </div>

              <div className="p-4 bg-zinc-900 rounded-lg border border-zinc-800 text-xs text-zinc-400 space-y-2 font-mono">
                <div className="flex justify-between">
                  <span>Active Dimensions:</span>
                  <span className="text-white">{activeKeys.length} / 8</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span>Input Vector:</span>
                  <span className="text-zinc-500 break-all text-[10px]">
                    [{activeKeys.length > 0 
                       ? activeKeys.map(k => preferences[k]).join(', ')
                       : 'Empty'}]
                  </span>
                </div>
                <button 
                  onClick={resetFilters}
                  className="w-full mt-2 py-2 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded transition-colors"
                >
                  <RefreshCw size={14} /> Reset Vector
                </button>
              </div>

            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8 xl:col-span-9">
            
            {/* Category Filter Chips */}
            <div className="mb-6 overflow-x-auto pb-2 scrollbar-hide">
              <div className="flex gap-2 min-w-max">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-white text-black"
                        : "bg-zinc-800 text-white hover:bg-zinc-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Recommended For You</h2>
              <span className="text-sm text-zinc-500">
                Top {topVideos.length} matches {selectedCategory !== "All" && `in ${selectedCategory}`}
              </span>
            </div>

            {magnitude(preferences, activeKeys) === 0 && activeKeys.length > 0 ? (
               <div className="h-64 flex flex-col items-center justify-center bg-zinc-900 rounded-xl border-2 border-dashed border-zinc-700 text-zinc-500">
                 <Calculator size={48} className="mb-4 opacity-50" />
                 <p className="text-lg">Set your preferences to see results.</p>
                 <p className="text-sm">Cannot calculate direction of a Zero Vector.</p>
               </div>
            ) : activeKeys.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center bg-zinc-900 rounded-xl border-2 border-dashed border-zinc-700 text-zinc-500">
                 <Activity size={48} className="mb-4 opacity-50" />
                 <p className="text-lg">No criteria selected.</p>
                 <p className="text-sm">Enable at least one slider to calculate similarity.</p>
               </div>
            ) : topVideos.length === 0 ? (
                <div className="h-48 flex items-center justify-center text-zinc-500">
                  No videos found in this category.
                </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                {topVideos.map((video, idx) => (
                  <VideoCard key={video.id} video={video} rank={idx + 1} />
                ))}
              </div>
            )}
            
            {/* Logic Explanation Footer */}
            <div className="mt-12 border-t border-zinc-800 pt-8">
              <h3 className="text-lg font-semibold mb-4 text-zinc-300">How it works</h3>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-zinc-400">
                <div className="space-y-2">
                  <h4 className="text-white font-medium">1. Dynamic Vector Projection</h4>
                  <p>
                    When you disable a slider, you are removing that dimension from the vector space entirely. 
                    If you disable "Views", the algorithm pretends the concept of "Views" doesn't exist for both you and the videos.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-medium">2. Cosine Similarity</h4>
                  <p>
                    We treat your preferences as a {activeKeys.length}D vector <code className="bg-zinc-800 px-1 rounded text-red-300">A</code> 
                    and each video as vector <code className="bg-zinc-800 px-1 rounded text-blue-300">B</code>. 
                    We calculate the cosine of the angle between them using only the enabled dimensions.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;