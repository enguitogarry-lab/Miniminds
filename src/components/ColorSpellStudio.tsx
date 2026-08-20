import React, { useState } from 'react';
import { Volume2, Sparkles, RefreshCw, CheckCircle2, FlaskConical, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COLOR_SPELL_LIST } from '../services/curatedData';
import { playSpeech, spellWordOutLoud } from '../services/speech';
import { addHistoryItem } from '../services/api';

interface ColorSpellStudioProps {
  onSelectTopicByName: (topicName: string) => void;
  soundEnabled: boolean;
}

export const ColorSpellStudio: React.FC<ColorSpellStudioProps> = ({
  onSelectTopicByName,
  soundEnabled
}) => {
  const [selectedColor, setSelectedColor] = useState(COLOR_SPELL_LIST[7]); // Default Turquoise!
  const [studioMode, setStudioMode] = useState<'inspect' | 'mix' | 'puzzle'>('inspect');

  // Color Mix state
  const [mixColor1, setMixColor1] = useState(COLOR_SPELL_LIST[4]); // Blue
  const [mixColor2, setMixColor2] = useState(COLOR_SPELL_LIST[2]); // Yellow

  // Puzzle State
  const [puzzleTarget, setPuzzleTarget] = useState(COLOR_SPELL_LIST[7]);
  const [scrambledLetters, setScrambledLetters] = useState<string[]>(() => {
    return COLOR_SPELL_LIST[7].name.toUpperCase().split('').sort(() => 0.5 - Math.random());
  });
  const [userLetters, setUserLetters] = useState<string[]>([]);
  const [puzzleCompleted, setPuzzleCompleted] = useState<boolean>(false);
  const [puzzleStreak, setPuzzleStreak] = useState<number>(0);

  const handleSelectColor = (color: (typeof COLOR_SPELL_LIST)[0]) => {
    setSelectedColor(color);
    if (soundEnabled) {
      spellWordOutLoud(color.name);
    }
    addHistoryItem({
      queryOrTopic: color.name,
      type: 'color_lab',
      category: 'Colors & Spellings'
    });
  };

  const handleStartPuzzle = (color: (typeof COLOR_SPELL_LIST)[0]) => {
    setPuzzleTarget(color);
    const letters = color.name.toUpperCase().split('').sort(() => 0.5 - Math.random());
    setScrambledLetters(letters);
    setUserLetters([]);
    setPuzzleCompleted(false);
  };

  const handlePickPuzzleLetter = (letter: string, index: number) => {
    if (puzzleCompleted) return;

    const nextUserLetters = [...userLetters, letter];
    setUserLetters(nextUserLetters);

    // Remove picked letter from scrambled pool
    const nextScrambled = [...scrambledLetters];
    nextScrambled.splice(index, 1);
    setScrambledLetters(nextScrambled);

    if (soundEnabled) playSpeech(letter, 1.1, 1.3);

    // Check if finished
    const targetWord = puzzleTarget.name.toUpperCase();
    if (nextUserLetters.join('') === targetWord) {
      setPuzzleCompleted(true);
      setPuzzleStreak((prev) => prev + 1);
      if (soundEnabled) {
        setTimeout(() => {
          spellWordOutLoud(puzzleTarget.name);
        }, 400);
      }
      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {}
    } else if (nextUserLetters.length === targetWord.length) {
      // Wrong spelling
      if (soundEnabled) playSpeech('Oops! Try again!', 1.0, 1.0);
    }
  };

  const handleResetCurrentPuzzle = () => {
    const letters = puzzleTarget.name.toUpperCase().split('').sort(() => 0.5 - Math.random());
    setScrambledLetters(letters);
    setUserLetters([]);
    setPuzzleCompleted(false);
  };

  // Determine mixed color name & hex
  const getMixedResult = (c1: string, c2: string) => {
    const pair = [c1.toLowerCase(), c2.toLowerCase()].sort().join('+');
    if (pair === 'blue+yellow') return { name: 'Green', hex: '#22C55E', formula: 'Blue + Yellow = Green' };
    if (pair === 'red+yellow') return { name: 'Orange', hex: '#F97316', formula: 'Red + Yellow = Orange' };
    if (pair === 'blue+red') return { name: 'Purple / Violet', hex: '#8B5CF6', formula: 'Blue + Red = Violet' };
    if (pair === 'blue+white' || pair === 'cyan+green') return { name: 'Turquoise', hex: '#40E0D0', formula: 'Cyan Blue + Sea Green = Turquoise' };
    if (pair === 'magenta+yellow') return { name: 'Scarlet Red', hex: '#EF4444', formula: 'Magenta + Yellow = Red' };
    if (pair === 'blue+magenta') return { name: 'Indigo', hex: '#4B0082', formula: 'Navy Blue + Magenta = Indigo' };
    if (pair === 'green+yellow') return { name: 'Chartreuse', hex: '#7FFF00', formula: 'Yellow + Green = Chartreuse' };
    return { name: `${c1} & ${c2} Blend`, hex: '#A855F7', formula: `${c1} mixed with ${c2}` };
  };

  const mixedOutput = getMixedResult(mixColor1.name, mixColor2.name);

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 rounded-3xl p-5 text-white shadow-md">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-2xl">🎨</span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Color & Exact Spelling Lab
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-pink-100 font-medium max-w-lg">
          Master exact letter spelling, phonics, color swatches, and experiment with color mixing!
        </p>

        {/* Mode Tabs */}
        <div className="flex bg-black/20 p-1 rounded-2xl mt-4 max-w-md">
          <button
            onClick={() => setStudioMode('inspect')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              studioMode === 'inspect' ? 'bg-white text-gray-900 shadow-sm' : 'text-white/80 hover:text-white'
            }`}
          >
            🎨 Color & Phonics
          </button>
          <button
            onClick={() => setStudioMode('mix')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              studioMode === 'mix' ? 'bg-white text-gray-900 shadow-sm' : 'text-white/80 hover:text-white'
            }`}
          >
            🧪 Color Mixer
          </button>
          <button
            onClick={() => setStudioMode('puzzle')}
            className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
              studioMode === 'puzzle' ? 'bg-white text-gray-900 shadow-sm' : 'text-white/80 hover:text-white'
            }`}
          >
            🧩 Spell Puzzle
          </button>
        </div>
      </div>

      {/* MODE 1: INSPECT COLOR & EXACT SPELLING */}
      {studioMode === 'inspect' && (
        <div className="space-y-4">
          {/* Active Highlight Card */}
          <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              {/* Giant Color Box */}
              <div
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl shadow-inner border-4 border-white flex flex-col items-center justify-center text-white p-3 text-center transition-all"
                style={{ backgroundColor: selectedColor.hex }}
              >
                <span className="font-extrabold text-xl sm:text-2xl drop-shadow-md">
                  {selectedColor.name}
                </span>
                <span className="text-[11px] font-mono bg-black/40 px-2 py-0.5 rounded-md mt-1 backdrop-blur-xs">
                  {selectedColor.hex}
                </span>
              </div>

              {/* Exact Spelling Breakdown */}
              <div className="space-y-2.5 w-full">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-wider">
                    Exact Letter-By-Letter Spelling:
                  </span>
                  <button
                    onClick={() => spellWordOutLoud(selectedColor.name)}
                    className="flex items-center space-x-1 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl transition-all"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Spell Out Loud</span>
                  </button>
                </div>

                {/* Letter Blocks */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedColor.name
                    .toUpperCase()
                    .split('')
                    .map((l, i) => (
                      <div
                        key={i}
                        className="w-10 h-11 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-indigo-950 font-mono font-black text-xl flex items-center justify-center shadow-xs"
                      >
                        {l}
                      </div>
                    ))}
                </div>

                {/* Syllable and Mnemonic */}
                <div className="bg-slate-50 p-3 rounded-2xl border border-gray-200 space-y-1">
                  <p className="text-xs text-gray-700">
                    <strong className="text-purple-700">Syllables:</strong>{' '}
                    {selectedColor.syllables.join(' • ')} ({selectedColor.syllables.length} syllable
                    {selectedColor.syllables.length > 1 ? 's' : ''})
                  </p>
                  <p className="text-xs text-gray-700">
                    <strong className="text-amber-700">Memory Trick:</strong>{' '}
                    {selectedColor.mnemonic}
                  </p>
                  <p className="text-xs text-gray-700">
                    <strong className="text-teal-700">Color Recipe:</strong> {selectedColor.mix}
                  </p>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => onSelectTopicByName(selectedColor.name)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl text-center shadow-xs transition-all active:scale-95"
                  >
                    🚀 Explore Full {selectedColor.name} Story & Quiz
                  </button>
                  <button
                    onClick={() => {
                      setStudioMode('puzzle');
                      handleStartPuzzle(selectedColor);
                    }}
                    className="bg-yellow-400 hover:bg-yellow-300 text-yellow-950 font-black text-xs py-2.5 px-3 rounded-xl shadow-xs transition-all active:scale-95"
                  >
                    🧩 Play Puzzle
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Color Palette Grid */}
          <div className="bg-white rounded-3xl p-5 border-2 border-gray-100 shadow-sm space-y-3">
            <h2 className="font-extrabold text-gray-900 text-sm sm:text-base flex items-center space-x-2">
              <span>🌈 Pick a Color to Inspect:</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {COLOR_SPELL_LIST.map((c) => {
                const isCurrent = selectedColor.name === c.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => handleSelectColor(c)}
                    className={`p-2.5 rounded-2xl border-2 flex items-center space-x-2 text-left transition-all active:scale-95 ${
                      isCurrent
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-sm ring-2 ring-indigo-200'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-xl shadow-inner border border-black/10 flex-shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="overflow-hidden">
                      <span className="font-extrabold text-xs text-gray-900 block truncate">
                        {c.name}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 block truncate">
                        {c.hex}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: COLOR MIXER BEAKER */}
      {studioMode === 'mix' && (
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm space-y-5">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-black">
              🧪
            </div>
            <div>
              <h2 className="font-extrabold text-gray-900 text-base">
                Interactive Color Mixing Beaker
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                Combine two colors to discover what brand new shade they make!
              </p>
            </div>
          </div>

          {/* Mixing Recipe Display */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-gray-200 flex flex-col items-center justify-center space-y-4">
            <div className="flex items-center justify-center space-x-3 sm:space-x-6">
              {/* Color 1 */}
              <div className="text-center space-y-1">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-md border-4 border-white"
                  style={{ backgroundColor: mixColor1.hex }}
                />
                <span className="text-xs font-bold text-gray-800">{mixColor1.name}</span>
              </div>

              <span className="text-2xl sm:text-3xl font-black text-gray-400">+</span>

              {/* Color 2 */}
              <div className="text-center space-y-1">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-md border-4 border-white"
                  style={{ backgroundColor: mixColor2.hex }}
                />
                <span className="text-xs font-bold text-gray-800">{mixColor2.name}</span>
              </div>

              <span className="text-2xl sm:text-3xl font-black text-gray-400">=</span>

              {/* Mixed Result */}
              <div className="text-center space-y-1">
                <div
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl shadow-lg border-4 border-white flex items-center justify-center text-white text-xs font-mono font-bold"
                  style={{ backgroundColor: mixedOutput.hex }}
                >
                  ✨
                </div>
                <span className="text-xs font-extrabold text-indigo-700">{mixedOutput.name}</span>
              </div>
            </div>

            <div className="bg-white px-4 py-2 rounded-2xl border border-gray-200 text-center">
              <p className="text-xs font-extrabold text-gray-900">
                Formula: <span className="text-indigo-600">{mixedOutput.formula}</span>
              </p>
              <p className="text-[11px] font-mono text-gray-500">Result HEX: {mixedOutput.hex}</p>
            </div>
          </div>

          {/* Color Selector Pills */}
          <div className="space-y-3">
            <div>
              <span className="text-xs font-extrabold text-gray-700 block mb-1">
                Select Color 1:
              </span>
              <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-none">
                {COLOR_SPELL_LIST.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setMixColor1(c)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold flex-shrink-0 ${
                      mixColor1.name === c.name
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-extrabold text-gray-700 block mb-1">
                Select Color 2:
              </span>
              <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-none">
                {COLOR_SPELL_LIST.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setMixColor2(c)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold flex-shrink-0 ${
                      mixColor2.name === c.name
                        ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: LETTER SCRAMBLE SPELLING PUZZLE */}
      {studioMode === 'puzzle' && (
        <div className="bg-white rounded-3xl p-6 border-2 border-yellow-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-yellow-100 text-yellow-800 flex items-center justify-center font-black">
                🧩
              </div>
              <div>
                <h2 className="font-extrabold text-gray-900 text-base">
                  Spell the Color Puzzle
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Tap the scrambled letters in exact order!
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 bg-yellow-50 text-yellow-900 px-3 py-1 rounded-xl text-xs font-black">
              <Trophy className="w-4 h-4 text-yellow-600" />
              <span>Streak: {puzzleStreak}</span>
            </div>
          </div>

          {/* Color Target Hint */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-gray-200">
            <div className="flex items-center space-x-3">
              <div
                className="w-12 h-12 rounded-2xl border-2 border-white shadow-md flex items-center justify-center text-white"
                style={{ backgroundColor: puzzleTarget.hex }}
              />
              <div>
                <span className="text-xs text-gray-500 font-bold block">Target Color:</span>
                <span className="text-sm font-black text-gray-900">{puzzleTarget.name}</span>
              </div>
            </div>

            <button
              onClick={handleResetCurrentPuzzle}
              className="p-2 bg-gray-200 hover:bg-gray-300 rounded-xl text-gray-700 text-xs font-bold flex items-center space-x-1"
              title="Reset letters"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          {/* User Assembled Word Row */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider block">
              Your Spelling:
            </span>
            <div className="flex flex-wrap gap-2 min-h-[56px] p-2 bg-indigo-50/60 rounded-2xl border-2 border-dashed border-indigo-200 items-center">
              {userLetters.length === 0 ? (
                <span className="text-xs text-indigo-400 italic px-2">
                  Tap letters below to spell {puzzleTarget.name}...
                </span>
              ) : (
                userLetters.map((l, i) => (
                  <div
                    key={i}
                    className="w-11 h-12 rounded-xl bg-indigo-600 text-white font-mono font-black text-xl flex items-center justify-center shadow-xs animate-bounce"
                    style={{ animationDuration: '0.3s' }}
                  >
                    {l}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Scrambled Available Letters */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider block">
              Available Letter Tiles:
            </span>
            <div className="flex flex-wrap gap-2">
              {scrambledLetters.map((letter, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePickPuzzleLetter(letter, idx)}
                  className="w-12 h-14 rounded-2xl bg-white hover:bg-yellow-50 text-indigo-950 border-2 border-indigo-200 hover:border-yellow-400 font-mono font-black text-2xl flex items-center justify-center shadow-sm active:scale-90 transition-all"
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {/* Completed banner */}
          {puzzleCompleted && (
            <div className="bg-emerald-50 border-2 border-emerald-300 p-4 rounded-2xl text-center space-y-2 animate-fadeIn">
              <div className="flex items-center justify-center space-x-2 text-emerald-800 font-black text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>SPELLED PERFECTLY: {puzzleTarget.name.toUpperCase()}!</span>
              </div>
              <p className="text-xs text-emerald-700 font-medium">
                Awesome phonics skill! Ready for the next color challenge?
              </p>
              <button
                onClick={() => {
                  const nextIndex = (COLOR_SPELL_LIST.indexOf(puzzleTarget) + 1) % COLOR_SPELL_LIST.length;
                  handleStartPuzzle(COLOR_SPELL_LIST[nextIndex]);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
              >
                Next Color Puzzle 🚀
              </button>
            </div>
          )}

          {/* Pick any other color to puzzle */}
          <div className="pt-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
              Choose another word to spell:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {COLOR_SPELL_LIST.map((c) => (
                <button
                  key={c.name}
                  onClick={() => handleStartPuzzle(c)}
                  className="px-2.5 py-1 rounded-xl bg-gray-100 hover:bg-yellow-100 text-gray-800 text-xs font-bold transition-colors"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
