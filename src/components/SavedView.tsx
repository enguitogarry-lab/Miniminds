import React, { useState } from 'react';
import { Backpack, Trash2, Volume2, ArrowRight, BookOpen, Layers, Sparkles } from 'lucide-react';
import { TopicDetail } from '../types';
import { saveTopicToStorage } from '../services/api';
import { playSpeech, spellWordOutLoud } from '../services/speech';

interface SavedViewProps {
  savedTopics: TopicDetail[];
  onSelectTopic: (topicId: string) => void;
  onSavedChange: () => void;
  soundEnabled: boolean;
}

export const SavedView: React.FC<SavedViewProps> = ({
  savedTopics,
  onSelectTopic,
  onSavedChange,
  soundEnabled
}) => {
  const [activeMode, setActiveMode] = useState<'list' | 'flashcards'>('list');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const handleRemove = (e: React.MouseEvent, topic: TopicDetail) => {
    e.stopPropagation();
    saveTopicToStorage(topic);
    onSavedChange();
    if (soundEnabled) playSpeech('Removed from backpack.');
  };

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % savedTopics.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + savedTopics.length) % savedTopics.length);
  };

  const activeCard = savedTopics[currentCardIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-5 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Backpack className="w-6 h-6 text-yellow-300" />
            <h1 className="text-2xl font-black tracking-tight">My Study Backpack</h1>
          </div>
          <p className="text-xs sm:text-sm text-emerald-100 font-medium">
            Saved topics & lessons ready for you to read, spell, and study anytime!
          </p>
        </div>

        {savedTopics.length > 0 && (
          <div className="flex bg-black/20 p-1 rounded-2xl">
            <button
              onClick={() => setActiveMode('list')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeMode === 'list' ? 'bg-white text-emerald-950 shadow-sm' : 'text-white/80 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>List ({savedTopics.length})</span>
            </button>
            <button
              onClick={() => {
                setActiveMode('flashcards');
                setIsFlipped(false);
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeMode === 'flashcards' ? 'bg-white text-emerald-950 shadow-sm' : 'text-white/80 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Flashcards</span>
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {savedTopics.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-gray-200 text-center space-y-3">
          <div className="text-5xl">🎒</div>
          <h2 className="font-extrabold text-gray-900 text-lg">Your backpack is empty!</h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Search for topics like <strong>Turquoise</strong> or <strong>Axolotl</strong> and tap the bookmark icon to save them here for future study!
          </p>
        </div>
      ) : activeMode === 'flashcards' && activeCard ? (
        /* FLASHCARD STUDY MODE */
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-2">
            <span>
              Flashcard {currentCardIndex + 1} of {savedTopics.length}
            </span>
            <span>Tap card to flip!</span>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8 min-h-[300px] flex flex-col justify-between shadow-md cursor-pointer hover:border-emerald-400 transition-all text-center relative select-none"
          >
            <div className="flex items-center justify-between">
              <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full">
                {activeCard.categoryEmoji} {activeCard.category}
              </span>
              <span className="text-xs text-gray-400 font-semibold">
                {isFlipped ? 'Answer Side' : 'Question Side'}
              </span>
            </div>

            {!isFlipped ? (
              <div className="py-6 space-y-3">
                <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">
                  How do you spell & explain:
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
                  {activeCard.title}
                </h2>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Think of the letters, syllables, and meaning before flipping!
                </p>
              </div>
            ) : (
              <div className="py-6 space-y-3">
                <div className="flex flex-wrap justify-center gap-1">
                  {activeCard.spelling.letters.map((l, i) => (
                    <span
                      key={i}
                      className="w-8 h-9 rounded-lg bg-emerald-600 text-white font-mono font-black text-lg flex items-center justify-center"
                    >
                      {l}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-xs font-bold text-emerald-800">
                  /{activeCard.spelling.phonetic}/
                </p>
                <p className="text-xs text-gray-700 max-w-md mx-auto line-clamp-3">
                  {activeCard.shortSummary}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  spellWordOutLoud(activeCard.title);
                }}
                className="text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-xl flex items-center space-x-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Hear Spelling</span>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTopic(activeCard.id);
                }}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
              >
                <span>Full Lesson</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Flashcard Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handlePrevCard}
              className="flex-1 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 rounded-2xl font-bold text-xs text-gray-800 shadow-2xs"
            >
              ⬅️ Previous Card
            </button>
            <button
              onClick={handleNextCard}
              className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 rounded-2xl font-bold text-xs text-white shadow-xs"
            >
              Next Card ➡️
            </button>
          </div>
        </div>
      ) : (
        /* LIST VIEW */
        <div className="space-y-3">
          {savedTopics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => onSelectTopic(topic.id)}
              className="bg-white rounded-2xl p-4 border-2 border-gray-100 hover:border-emerald-200 shadow-2xs hover:shadow-sm transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="space-y-1 pr-3 flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-base">{topic.categoryEmoji}</span>
                  <h3 className="font-extrabold text-base text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {topic.title}
                  </h3>
                  {topic.color && (
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/10 flex-shrink-0"
                      style={{ backgroundColor: topic.color.hex }}
                    />
                  )}
                </div>

                <div className="flex items-center space-x-1 font-mono text-xs font-bold text-indigo-700">
                  <span>🔤</span>
                  <span>{topic.spelling.word}</span>
                </div>

                <p className="text-xs text-gray-500 line-clamp-1">{topic.shortSummary}</p>
              </div>

              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    spellWordOutLoud(topic.title);
                  }}
                  className="p-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                  title="Pronounce & spell"
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                <button
                  onClick={(e) => handleRemove(e, topic)}
                  className="p-2 rounded-xl bg-gray-100 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                  title="Remove from backpack"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
