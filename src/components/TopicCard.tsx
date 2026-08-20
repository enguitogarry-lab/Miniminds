import React from 'react';
import { Volume2, Bookmark, BookmarkCheck, ArrowRight } from 'lucide-react';
import { SearchResultItem } from '../types';
import { playSpeech, spellWordOutLoud } from '../services/speech';

interface TopicCardProps {
  item: SearchResultItem;
  onSelect: (topicId: string) => void;
  isSaved: boolean;
  onToggleSave: (e: React.MouseEvent, item: SearchResultItem) => void;
  soundEnabled: boolean;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  item,
  onSelect,
  isSaved,
  onToggleSave,
  soundEnabled
}) => {
  const handlePronounce = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (soundEnabled) {
      spellWordOutLoud(item.title);
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Brain-Buster':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div
      onClick={() => onSelect(item.id)}
      className="bg-white rounded-2xl border-2 border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all p-4 cursor-pointer flex flex-col justify-between relative group active:scale-[0.99]"
    >
      {/* Top row */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center space-x-1 bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-semibold">
            <span>{item.categoryEmoji}</span>
            <span className="truncate max-w-[120px]">{item.category}</span>
          </span>

          <div className="flex items-center space-x-1.5">
            {/* Audio Button */}
            <button
              onClick={handlePronounce}
              className="p-1.5 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
              title="Hear Spelling & Pronunciation"
            >
              <Volume2 className="w-4 h-4" />
            </button>

            {/* Save Button */}
            <button
              onClick={(e) => onToggleSave(e, item)}
              className={`p-1.5 rounded-xl transition-colors ${
                isSaved
                  ? 'bg-amber-100 text-amber-600 hover:bg-amber-200'
                  : 'bg-gray-100 text-gray-400 hover:text-gray-600 hover:bg-gray-200'
              }`}
              title={isSaved ? 'Saved in Backpack' : 'Save to Backpack'}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4 fill-amber-500 text-amber-600" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Title and Color Badge */}
        <div className="flex items-center space-x-2 my-1">
          {item.colorHex && (
            <div
              className="w-4 h-4 rounded-full border border-black/10 shadow-inner flex-shrink-0"
              style={{ backgroundColor: item.colorHex }}
            />
          )}
          <h3 className="font-extrabold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">
            {item.title}
          </h3>
        </div>

        {/* Spelling highlight */}
        {item.spellingSnippet && (
          <div className="my-1.5 flex items-center space-x-1.5 bg-indigo-50/70 border border-indigo-100 px-2.5 py-1 rounded-xl text-xs">
            <span className="font-bold text-indigo-700 text-[11px] uppercase tracking-wider">
              🔤 Spell:
            </span>
            <span className="font-mono font-bold text-indigo-950 tracking-wider truncate">
              {item.spellingSnippet}
            </span>
          </div>
        )}

        {/* Snippet text */}
        <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed mt-1">
          {item.shortSnippet}
        </p>
      </div>

      {/* Footer info */}
      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-gray-100">
        <span
          className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border ${getDifficultyColor(
            item.difficulty
          )}`}
        >
          {item.difficulty}
        </span>

        <span className="text-xs font-bold text-indigo-600 flex items-center group-hover:translate-x-0.5 transition-transform">
          <span>Explore</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </span>
      </div>
    </div>
  );
};
