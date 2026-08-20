import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, ArrowRight, Lightbulb } from 'lucide-react';
import { RecommendationItem, TopicDetail, HistoryItem } from '../types';
import { fetchRecommendations } from '../services/api';
import { playSpeech } from '../services/speech';

interface RecommendationsViewProps {
  history: HistoryItem[];
  savedTopics: TopicDetail[];
  onSelectTopic: (topicIdOrTitle: string) => void;
  soundEnabled: boolean;
}

export const RecommendationsView: React.FC<RecommendationsViewProps> = ({
  history,
  savedTopics,
  onSelectTopic,
  soundEnabled
}) => {
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadRecs = async () => {
    setLoading(true);
    try {
      const data = await fetchRecommendations(history, savedTopics);
      setRecommendations(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecs();
  }, []);

  const handleRefresh = () => {
    if (soundEnabled) playSpeech('Refreshing your magical recommendations!');
    loadRecs();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-yellow-200 animate-pulse" />
            <h1 className="text-2xl font-black tracking-tight">Magic Picks For You</h1>
          </div>
          <p className="text-xs sm:text-sm text-orange-100 font-medium">
            AI recommendations crafted from what you searched, studied, and loved!
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="p-2.5 bg-white/20 hover:bg-white/30 rounded-2xl text-white transition-all active:scale-95 disabled:opacity-50"
          title="Refresh recommendations"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Exploration Insights Banner */}
      <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-200 flex items-center space-x-3 text-xs text-amber-900">
        <div className="p-2 bg-amber-200 text-amber-900 rounded-xl flex-shrink-0">
          <Lightbulb className="w-4 h-4" />
        </div>
        <div>
          <span className="font-extrabold uppercase text-[10px] tracking-wider text-amber-700 block">
            Smart Learning Match:
          </span>
          <p className="font-medium">
            {history.length > 0
              ? `Tailored based on your recent interest in "${history[0].queryOrTopic}" and ${savedTopics.length} saved backpack items.`
              : 'Tailored for curious 10-year-old minds exploring colors, animals, and science!'}
          </p>
        </div>
      </div>

      {/* Recommendation Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-white rounded-3xl p-5 border border-gray-100 shadow-2xs space-y-3 animate-pulse"
            >
              <div className="w-24 h-5 bg-gray-200 rounded-full" />
              <div className="w-40 h-6 bg-gray-200 rounded-xl" />
              <div className="w-full h-12 bg-gray-100 rounded-xl" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              onClick={() => onSelectTopic(rec.title)}
              className="bg-white rounded-3xl p-5 border-2 border-gray-100 hover:border-amber-300 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group active:scale-[0.99]"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center space-x-1 bg-amber-50 text-amber-900 px-2.5 py-1 rounded-full text-xs font-extrabold">
                    <span>{rec.categoryEmoji}</span>
                    <span>{rec.category}</span>
                  </span>

                  {rec.colorHex && (
                    <span
                      className="w-4 h-4 rounded-full border border-black/10 shadow-inner"
                      style={{ backgroundColor: rec.colorHex }}
                    />
                  )}
                </div>

                <h3 className="font-black text-gray-900 text-lg group-hover:text-amber-600 transition-colors">
                  {rec.title}
                </h3>

                {/* Why recommended */}
                <div className="my-2 bg-slate-50 p-2.5 rounded-xl border border-gray-100">
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 block">
                    ✨ Why You'll Love This:
                  </span>
                  <p className="text-xs font-semibold text-gray-700 mt-0.5">{rec.reason}</p>
                </div>

                <p className="text-xs text-gray-500 line-clamp-2 italic">
                  "{rec.funFactSnippet}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 mt-2 border-t border-gray-100">
                <span className="text-xs font-extrabold text-amber-600 group-hover:underline">
                  Start Exploring
                </span>
                <ArrowRight className="w-4 h-4 text-amber-600 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
