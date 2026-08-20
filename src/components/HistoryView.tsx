import React from 'react';
import { History, Trash2, ArrowRight, Clock, Search, BookOpen, Palette, Trophy } from 'lucide-react';
import { HistoryItem } from '../types';
import { clearHistoryStorage } from '../services/api';
import { playSpeech } from '../services/speech';

interface HistoryViewProps {
  history: HistoryItem[];
  onSelectTopic: (topicIdOrQuery: string) => void;
  onHistoryChange: () => void;
  soundEnabled: boolean;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onSelectTopic,
  onHistoryChange,
  soundEnabled
}) => {
  const handleClear = () => {
    clearHistoryStorage();
    onHistoryChange();
    if (soundEnabled) playSpeech('Exploration log cleared.');
  };

  const formatTimeAgo = (timestamp: number) => {
    const diffMs = Date.now() - timestamp;
    const mins = Math.floor(diffMs / (1000 * 60));
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const getTypeIcon = (type: HistoryItem['type']) => {
    switch (type) {
      case 'search':
        return <Search className="w-4 h-4 text-indigo-500" />;
      case 'color_lab':
        return <Palette className="w-4 h-4 text-pink-500" />;
      case 'quiz_completed':
        return <Trophy className="w-4 h-4 text-amber-500" />;
      default:
        return <BookOpen className="w-4 h-4 text-emerald-500" />;
    }
  };

  const searchesCount = history.filter((h) => h.type === 'search').length;
  const viewedCount = history.filter((h) => h.type === 'view_topic').length;
  const colorCount = history.filter((h) => h.type === 'color_lab').length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-5 text-white shadow-md flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <History className="w-6 h-6 text-yellow-300" />
            <h1 className="text-2xl font-black tracking-tight">My Exploration Log</h1>
          </div>
          <p className="text-xs sm:text-sm text-blue-100 font-medium">
            Everything you searched, studied, and explored on your learning journey!
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClear}
            className="flex items-center space-x-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all active:scale-95"
            title="Clear Log"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear Log</span>
          </button>
        )}
      </div>

      {/* Exploration Stats Grid */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white p-3.5 rounded-2xl border border-gray-200 text-center shadow-2xs">
          <span className="text-xl font-black text-indigo-600 block">{history.length}</span>
          <span className="text-[11px] font-bold text-gray-500">Total Sparks</span>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-gray-200 text-center shadow-2xs">
          <span className="text-xl font-black text-emerald-600 block">{viewedCount}</span>
          <span className="text-[11px] font-bold text-gray-500">Topics Explored</span>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-gray-200 text-center shadow-2xs">
          <span className="text-xl font-black text-pink-600 block">{colorCount}</span>
          <span className="text-[11px] font-bold text-gray-500">Color Labs</span>
        </div>
      </div>

      {/* History Items List */}
      {history.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-gray-200 text-center space-y-3">
          <div className="text-5xl">📜</div>
          <h2 className="font-extrabold text-gray-900 text-lg">No exploration history yet!</h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Search for topics, inspect colors, or ask Sparky questions to build your personal learning log!
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-2xs space-y-2">
          <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider block px-2">
            Recent Timeline:
          </span>
          <div className="divide-y divide-gray-100">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectTopic(item.topicId || item.queryOrTopic)}
                className="py-3 px-2 flex items-center justify-between hover:bg-indigo-50/50 rounded-xl transition-colors cursor-pointer group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-white group-hover:shadow-2xs transition-all">
                    {getTypeIcon(item.type)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {item.queryOrTopic}
                    </h3>
                    <div className="flex items-center space-x-2 text-[11px] text-gray-400">
                      {item.category && <span>{item.category}</span>}
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(item.timestamp)}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
