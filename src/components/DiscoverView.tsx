import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles, RefreshCw, Wand2, Compass, AlertCircle } from 'lucide-react';
import { SearchResultItem } from '../types';
import { TopicCard } from './TopicCard';
import { EXPLORATION_CATEGORIES, CURATED_TOPICS } from '../services/curatedData';
import { searchTopics, saveTopicToStorage, isTopicSaved, addHistoryItem } from '../services/api';
import { playSpeech } from '../services/speech';

interface DiscoverViewProps {
  onSelectTopic: (topicId: string) => void;
  onSavedChange: () => void;
  soundEnabled: boolean;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  onSelectTopic,
  onSavedChange,
  soundEnabled
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Trigger search whenever category changes or initial mount
  useEffect(() => {
    executeSearch(searchQuery, selectedCategory);
  }, [selectedCategory]);

  const executeSearch = async (queryText: string, category: string) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const data = await searchTopics(queryText, category);
      setResults(data);

      if (queryText.trim()) {
        addHistoryItem({
          queryOrTopic: queryText.trim(),
          type: 'search',
          category: category !== 'all' ? category : undefined
        });
      }
    } catch (err: any) {
      console.warn('Search notice:', err);
      // Safe fallback to local curated topics
      setErrorMessage('Using offline wonder topics.');
      const localMatches = CURATED_TOPICS.map((t) => ({
        id: t.id,
        title: t.title,
        category: t.category,
        categoryEmoji: t.categoryEmoji,
        shortSnippet: t.shortSummary,
        colorHex: t.color?.hex || '#8B5CF6',
        spellingSnippet: t.spelling.letters.join('-'),
        difficulty: (t.spelling.letters.length > 8 ? 'Brain-Buster' : t.spelling.letters.length > 5 ? 'Medium' : 'Easy') as any
      }));
      setResults(localMatches);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(searchQuery, selectedCategory);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    executeSearch('', selectedCategory);
  };

  const handleToggleSaveCard = (e: React.MouseEvent, item: SearchResultItem) => {
    e.stopPropagation();
    const fullTopic = CURATED_TOPICS.find((t) => t.id === item.id) || {
      id: item.id,
      title: item.title,
      category: item.category,
      categoryEmoji: item.categoryEmoji,
      shortSummary: item.shortSnippet,
      fullExplanation: item.shortSnippet,
      ageAppropriateLevel: 'Ages 8-12',
      spelling: {
        word: item.title.toUpperCase(),
        letters: item.title.toUpperCase().replace(/[^A-Z]/g, '').split(''),
        syllables: [item.title],
        phonetic: item.title.toLowerCase(),
        vowelCount: 3,
        consonantCount: 4,
        mnemonic: `Remember ${item.title}!`
      },
      color: item.colorHex
        ? {
            name: item.title,
            hex: item.colorHex,
            rgb: 'rgb(79, 70, 229)',
            category: 'cool' as const,
            funTrivia: 'A dazzling learning topic!',
            mood: 'Bright & curious'
          }
        : undefined,
      funFacts: [item.shortSnippet],
      didYouKnow: `Learning new words like ${item.title} makes your mind sharper!`,
      quiz: [],
      relatedTopics: ['Turquoise', 'Chameleon'],
      tags: ['search', 'learning']
    };

    saveTopicToStorage(fullTopic);
    onSavedChange();
    if (soundEnabled) playSpeech(isTopicSaved(item.id) ? 'Removed from Backpack' : 'Saved to Backpack!');
  };

  const handleRandomSpark = () => {
    const randomTopic = CURATED_TOPICS[Math.floor(Math.random() * CURATED_TOPICS.length)];
    if (soundEnabled) playSpeech(`Surprise spark: ${randomTopic.title}!`);
    onSelectTopic(randomTopic.id);
  };

  const trendingTags = [
    { label: '🎨 Turquoise', id: 'turquoise', name: 'Turquoise' },
    { label: '🦎 Chameleon', id: 'chameleon', name: 'Chameleon' },
    { label: '🐾 Axolotl', id: 'axolotl', name: 'Axolotl' },
    { label: '🚀 Jupiter', id: 'jupiter', name: 'Jupiter' },
    { label: '🔬 Photosynthesis', id: 'photosynthesis', name: 'Photosynthesis' },
    { label: '🎨 Magenta', id: 'magenta', name: 'Magenta' },
    { label: '🌋 Volcano', id: 'volcano', name: 'Volcano' },
    { label: '🎨 Indigo', id: 'indigo', name: 'Indigo' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-24">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-5 sm:p-6 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-yellow-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-POWERED EXPLORATION</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            What do you want to discover today?
          </h1>
          <p className="text-xs sm:text-sm text-indigo-100 max-w-lg font-medium">
            Search any topic to master exact spellings, colors, fun science, and mind-blowing facts!
          </p>
        </div>

        <button
          onClick={handleRandomSpark}
          className="mt-3 bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-yellow-950 font-black px-3.5 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer"
        >
          <Wand2 className="w-4 h-4" />
          <span>Surprise Spark (Random)</span>
        </button>
      </div>

      {/* Robust Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any topic (e.g. Turquoise, Chameleon, Jupiter...)"
            className="w-full bg-white border-2 border-indigo-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-2xl pl-11 pr-28 py-3.5 text-sm sm:text-base font-semibold text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-all"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
          />

          <div className="absolute right-2 flex items-center space-x-1.5">
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-50 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
      </form>

      {/* Error / Notice message if any */}
      {errorMessage && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-3 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Trending Quick Suggestions */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
          ⚡ Popular Sparks for 10-Year-Olds:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {trendingTags.map((tag, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSearchQuery(tag.name);
                executeSearch(tag.name, selectedCategory);
              }}
              className="bg-white hover:bg-indigo-50 hover:border-indigo-300 border border-gray-200 text-gray-700 hover:text-indigo-600 text-xs font-bold px-3 py-1.5 rounded-xl shadow-2xs transition-all active:scale-95 cursor-pointer"
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Horizontal Filter Pills */}
      <div className="space-y-1.5 pt-1">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
          📂 Filter by Category:
        </span>
        <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-none no-scrollbar">
          {EXPLORATION_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 flex items-center space-x-1.5 px-3.5 py-2 rounded-2xl text-xs font-extrabold transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm scale-105'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Exploration Cards Display */}
      <div className="pt-2 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-gray-900 flex items-center space-x-2">
            <Compass className="w-5 h-5 text-indigo-600" />
            <span>Exploration Sparks</span>
            <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded-full">
              {results.length} topics
            </span>
          </h2>

          {loading && (
            <div className="flex items-center space-x-1.5 text-xs text-indigo-600 font-bold">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Searching sparks...</span>
            </div>
          )}
        </div>

        {results.length === 0 && !loading ? (
          <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-gray-200 p-6 space-y-3">
            <div className="text-4xl">🔍</div>
            <h3 className="font-extrabold text-gray-800 text-base">
              {searchQuery ? `No exact match for "${searchQuery}"` : 'No topics in this category'}
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Try searching for colors like <strong>Turquoise</strong>, animals like <strong>Chameleon</strong>, or reset filters!
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                executeSearch('', 'all');
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-xs active:scale-95 transition-all"
            >
              Reset & Show All Topics
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {results.map((item) => (
              <TopicCard
                key={item.id}
                item={item}
                onSelect={(id) => onSelectTopic(id)}
                isSaved={isTopicSaved(item.id)}
                onToggleSave={handleToggleSaveCard}
                soundEnabled={soundEnabled}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
