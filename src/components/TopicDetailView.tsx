import React, { useState } from 'react';
import {
  ArrowLeft,
  Volume2,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  Lightbulb,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Share2,
  MessageSquare,
  Flame,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TopicDetail } from '../types';
import { playSpeech, spellWordOutLoud } from '../services/speech';

interface TopicDetailViewProps {
  topic: TopicDetail;
  onBack: () => void;
  isSaved: boolean;
  onToggleSave: (topic: TopicDetail) => void;
  onOpenChatWithTopic: (topicTitle: string) => void;
  onSelectRelatedTopic: (topicTitle: string) => void;
  soundEnabled: boolean;
}

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  onBack,
  isSaved,
  onToggleSave,
  onOpenChatWithTopic,
  onSelectRelatedTopic,
  soundEnabled
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const handleReadAloud = () => {
    if (soundEnabled) {
      playSpeech(`${topic.title}. ${topic.shortSummary} ${topic.fullExplanation}`);
    }
  };

  const handleSpellOutLoud = () => {
    if (soundEnabled) {
      spellWordOutLoud(topic.spelling.word);
    }
  };

  const handleLetterClick = (letter: string) => {
    setActiveLetter(letter);
    if (soundEnabled) {
      playSpeech(`Letter ${letter}!`, 1.0, 1.2);
    }
    setTimeout(() => setActiveLetter(null), 600);
  };

  const handleSelectAnswer = (qId: string, optionIndex: number, correctIndex: number) => {
    if (selectedAnswers[qId] !== undefined) return; // already answered

    const isCorrect = optionIndex === correctIndex;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIndex }));

    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
      if (soundEnabled) {
        playSpeech('Great job! That is correct!', 1.0, 1.3);
      }
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch {}
    } else {
      if (soundEnabled) {
        playSpeech('Almost! Check the explanation below.', 0.95, 1.0);
      }
    }

    // Check if all answered
    if (topic.quiz && Object.keys(selectedAnswers).length + 1 >= topic.quiz.length) {
      setQuizFinished(true);
      if (isCorrect) {
        setTimeout(() => {
          try {
            confetti({
              particleCount: 80,
              spread: 100,
              origin: { y: 0.6 }
            });
          } catch {}
        }, 500);
      }
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `WonderSparks: ${topic.title}`,
          text: `Check out ${topic.title} and learn how to spell it on WonderSparks!`,
          url: window.location.href
        });
      } catch {}
    } else {
      navigator.clipboard?.writeText(window.location.href);
      if (soundEnabled) playSpeech('Link copied to clipboard!');
    }
  };

  const themeHex = topic.color?.hex || '#4F46E5';

  return (
    <div className="min-h-screen bg-slate-50 pb-28">
      {/* Top sticky navigation bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-3 shadow-xs">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center space-x-1.5 text-gray-700 hover:text-indigo-600 font-bold text-sm bg-gray-100 hover:bg-indigo-50 px-3 py-1.5 rounded-xl transition-all active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleReadAloud}
              className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-all active:scale-95"
              title="Read aloud"
            >
              <Volume2 className="w-5 h-5" />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all active:scale-95"
              title="Share topic"
            >
              <Share2 className="w-5 h-5" />
            </button>

            <button
              onClick={() => onToggleSave(topic)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-xl font-bold text-xs transition-all active:scale-95 ${
                isSaved
                  ? 'bg-amber-400 text-amber-950 shadow-sm'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 fill-amber-950" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>Save to Backpack</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
        {/* Main Hero Header */}
        <div
          className="rounded-3xl p-6 text-white shadow-lg relative overflow-hidden transition-all"
          style={{
            background: `linear-gradient(135deg, ${themeHex} 0%, #1e1b4b 100%)`
          }}
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl select-none pointer-events-none">
            {topic.categoryEmoji}
          </div>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1">
                <span>{topic.categoryEmoji}</span>
                <span>{topic.category}</span>
              </span>
              <span className="bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-semibold">
                🎯 {topic.ageAppropriateLevel || 'Ages 8-12'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
              {topic.title}
            </h1>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
              {topic.shortSummary}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mt-5">
              <button
                onClick={handleSpellOutLoud}
                className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-yellow-950 font-black px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center space-x-2 shadow-md transition-all"
              >
                <Volume2 className="w-4 h-4" />
                <span>Spell It Out Loud!</span>
              </button>

              <button
                onClick={() => onOpenChatWithTopic(topic.title)}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-md active:scale-95 text-white font-bold px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center space-x-1.5 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ask Sparky About This</span>
              </button>
            </div>
          </div>
        </div>

        {/* EXACT SPELLING MASTERY CARD */}
        <section className="bg-white rounded-3xl p-5 border-2 border-indigo-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-lg">
                🔤
              </div>
              <div>
                <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
                  Exact Spelling Masterclass
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Tap any letter to hear its sound!
                </p>
              </div>
            </div>

            <button
              onClick={handleSpellOutLoud}
              className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl flex items-center space-x-1 transition-all"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Hear Phonics</span>
            </button>
          </div>

          {/* Big Interactive Letter Tiles */}
          <div className="flex flex-wrap gap-2 pt-1 pb-2 justify-center sm:justify-start">
            {topic.spelling.letters.map((letter, idx) => (
              <button
                key={idx}
                onClick={() => handleLetterClick(letter)}
                className={`w-11 h-12 sm:w-13 sm:h-14 rounded-2xl flex flex-col items-center justify-center font-mono font-black text-xl sm:text-2xl shadow-sm border-2 transition-all active:scale-90 ${
                  activeLetter === letter
                    ? 'bg-yellow-400 text-yellow-950 border-yellow-500 scale-110'
                    : 'bg-slate-50 text-indigo-950 border-indigo-100 hover:border-indigo-400 hover:bg-indigo-50'
                }`}
              >
                <span>{letter}</span>
                <span className="text-[9px] text-gray-400 -mt-1 font-sans font-normal">
                  {idx + 1}
                </span>
              </button>
            ))}
          </div>

          {/* Phonics & Syllables Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <div className="bg-indigo-50/60 rounded-2xl p-3 border border-indigo-100">
              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider block mb-1">
                Syllable Rhythm
              </span>
              <div className="flex flex-wrap gap-1.5">
                {topic.spelling.syllables.map((syl, i) => (
                  <span
                    key={i}
                    className="bg-white text-indigo-900 font-bold px-2 py-0.5 rounded-lg text-xs shadow-2xs border border-indigo-200"
                  >
                    {syl}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-purple-50/60 rounded-2xl p-3 border border-purple-100">
              <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider block mb-1">
                Phonetic Sound
              </span>
              <p className="font-mono font-bold text-purple-950 text-xs sm:text-sm">
                /{topic.spelling.phonetic}/
              </p>
            </div>

            <div className="bg-emerald-50/60 rounded-2xl p-3 border border-emerald-100">
              <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider block mb-1">
                Letter Stats
              </span>
              <p className="text-xs font-bold text-emerald-950">
                {topic.spelling.vowelCount} Vowels • {topic.spelling.consonantCount} Consonants
              </p>
            </div>
          </div>

          {/* Mnemonic Trick */}
          {topic.spelling.mnemonic && (
            <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-200 flex items-start space-x-3">
              <div className="p-1.5 bg-amber-200 text-amber-900 rounded-xl mt-0.5">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-amber-900 uppercase tracking-wider">
                  Memory Trick (Never Forget!)
                </h4>
                <p className="text-xs font-medium text-amber-950 leading-relaxed mt-0.5">
                  {topic.spelling.mnemonic}
                </p>
              </div>
            </div>
          )}

          {/* Common Spelling Mistakes to Avoid */}
          {topic.spelling.commonMistakes && topic.spelling.commonMistakes.length > 0 && (
            <div className="text-xs text-gray-500 flex items-center space-x-2 pt-1">
              <span className="font-bold text-rose-500">🚫 Don't spell like:</span>
              <div className="flex flex-wrap gap-1.5">
                {topic.spelling.commonMistakes.map((mistake, mIdx) => (
                  <span
                    key={mIdx}
                    className="line-through bg-rose-50 text-rose-700 px-2 py-0.5 rounded-md font-mono font-semibold"
                  >
                    {mistake}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* COLOR PROFILE CARD (if available) */}
        {topic.color && (
          <section className="bg-white rounded-3xl p-5 border-2 border-gray-100 shadow-sm space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center font-black text-lg">
                🎨
              </div>
              <div>
                <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
                  Color Profile: {topic.color.name}
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Identification, RGB mix, and mood
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
              {/* Big Color Swatch */}
              <div
                className="w-24 h-24 rounded-2xl shadow-inner border-4 border-white flex flex-col items-center justify-center text-white text-xs font-mono font-bold flex-shrink-0"
                style={{ backgroundColor: topic.color.hex }}
              >
                <span className="bg-black/30 px-1.5 py-0.5 rounded backdrop-blur-xs">
                  {topic.color.hex}
                </span>
              </div>

              {/* Color Details */}
              <div className="space-y-1.5 w-full text-center sm:text-left">
                <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                  <span className="bg-white border border-gray-200 text-gray-800 text-xs font-mono font-bold px-2.5 py-1 rounded-xl">
                    HEX: {topic.color.hex}
                  </span>
                  <span className="bg-white border border-gray-200 text-gray-800 text-xs font-mono font-bold px-2.5 py-1 rounded-xl">
                    RGB: {topic.color.rgb}
                  </span>
                  <span className="bg-white border border-gray-200 text-gray-800 text-xs font-bold px-2.5 py-1 rounded-xl capitalize">
                    {topic.color.category} Tone
                  </span>
                </div>

                {topic.color.colorMix && (
                  <p className="text-xs text-gray-700">
                    <strong className="text-indigo-600">🧪 Color Mixing Recipe:</strong>{' '}
                    {topic.color.colorMix}
                  </p>
                )}

                <p className="text-xs text-gray-600 italic">
                  💡 "{topic.color.funTrivia}"
                </p>
              </div>
            </div>
          </section>
        )}

        {/* FULL EXPLANATION */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-gray-100 shadow-sm space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-lg">
              📖
            </div>
            <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
              Deep Dive Story & Explanation
            </h2>
          </div>

          <div className="prose prose-indigo text-gray-700 text-sm sm:text-base leading-relaxed">
            <p className="font-medium">{topic.fullExplanation}</p>
          </div>
        </section>

        {/* FUN FACTS */}
        {topic.funFacts && topic.funFacts.length > 0 && (
          <section className="bg-white rounded-3xl p-5 border-2 border-gray-100 shadow-sm space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black text-lg">
                💥
              </div>
              <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
                Mind-Blowing Fun Facts
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {topic.funFacts.map((fact, fIdx) => (
                <div
                  key={fIdx}
                  className="bg-gradient-to-br from-slate-50 to-indigo-50/40 p-3.5 rounded-2xl border border-indigo-100 flex items-start space-x-2.5"
                >
                  <span className="text-lg flex-shrink-0">✨</span>
                  <p className="text-xs sm:text-sm text-gray-800 font-medium leading-snug">
                    {fact}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* DID YOU KNOW BANNER */}
        {topic.didYouKnow && (
          <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-3xl p-5 text-white shadow-md flex items-start space-x-3.5">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-2xl text-2xl flex-shrink-0">
              🤯
            </div>
            <div>
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-teal-100">
                Did You Know?
              </h3>
              <p className="text-sm sm:text-base font-semibold leading-relaxed mt-0.5">
                {topic.didYouKnow}
              </p>
            </div>
          </div>
        )}

        {/* MINI QUIZ CHALLENGE */}
        {topic.quiz && topic.quiz.length > 0 && (
          <section className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-purple-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-black text-lg">
                  🎯
                </div>
                <div>
                  <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
                    Spelling & Knowledge Mini Quiz
                  </h2>
                  <p className="text-xs text-gray-500 font-medium">
                    Test your memory and win Sparks!
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 bg-purple-50 text-purple-700 px-3 py-1 rounded-xl text-xs font-extrabold">
                <Award className="w-4 h-4 text-purple-600" />
                <span>
                  Score: {quizScore}/{topic.quiz.length}
                </span>
              </div>
            </div>

            <div className="space-y-5 pt-2">
              {topic.quiz.map((q, qIndex) => {
                const answeredIndex = selectedAnswers[q.id];
                const isAnswered = answeredIndex !== undefined;

                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-gray-200 space-y-3"
                  >
                    <p className="font-extrabold text-gray-900 text-sm">
                      <span className="text-purple-600 mr-1.5">Q{qIndex + 1}.</span>
                      {q.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIndex) => {
                        const isSelected = answeredIndex === optIndex;
                        const isCorrect = q.correctIndex === optIndex;

                        let btnStyle =
                          'bg-white hover:bg-purple-50 text-gray-800 border-gray-200';
                        if (isAnswered) {
                          if (isCorrect) {
                            btnStyle =
                              'bg-emerald-50 text-emerald-900 border-emerald-400 font-bold';
                          } else if (isSelected && !isCorrect) {
                            btnStyle =
                              'bg-rose-50 text-rose-900 border-rose-400 font-bold';
                          } else {
                            btnStyle = 'bg-gray-100 text-gray-400 border-gray-200';
                          }
                        }

                        return (
                          <button
                            key={optIndex}
                            disabled={isAnswered}
                            onClick={() => handleSelectAnswer(q.id, optIndex, q.correctIndex)}
                            className={`p-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between text-left transition-all ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            )}
                            {isAnswered && isSelected && !isCorrect && (
                              <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="p-3 bg-white rounded-xl border border-gray-200 text-xs font-medium text-gray-700 animate-fadeIn">
                        <strong className="text-indigo-600">Explanation:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {quizFinished && (
              <div className="p-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl text-center space-y-1">
                <p className="font-extrabold text-base">
                  🎉 Quiz Completed! You scored {quizScore} out of {topic.quiz.length}!
                </p>
                <p className="text-xs text-purple-100 font-medium">
                  {quizScore === topic.quiz.length
                    ? '🌟 Perfect Master Score! You are a superstar explorer!'
                    : 'Awesome effort! Keep exploring and practicing spelling!'}
                </p>
              </div>
            )}
          </section>
        )}

        {/* RELATED TOPICS */}
        {topic.relatedTopics && topic.relatedTopics.length > 0 && (
          <section className="bg-white rounded-3xl p-5 border-2 border-gray-100 shadow-sm space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-lg">
                🧭
              </div>
              <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
                Keep Exploring Related Sparks
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {topic.relatedTopics.map((rel, rIdx) => (
                <button
                  key={rIdx}
                  onClick={() => onSelectRelatedTopic(rel)}
                  className="bg-indigo-50 hover:bg-indigo-100 active:scale-95 text-indigo-700 font-bold px-3.5 py-2 rounded-xl text-xs flex items-center space-x-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{rel}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
