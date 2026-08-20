/**
 * Speech synthesis utility for pronouncing words, spelling out loud letter by letter,
 * and reading explanations for 10-year-olds.
 */

export const playSpeech = (text: string, rate: number = 0.9, pitch: number = 1.1): void => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  window.speechSynthesis.cancel(); // Stop ongoing speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate; // Slightly slower for kids
  utterance.pitch = pitch; // Cheerful friendly pitch

  // Pick an English voice if available
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha')));
  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  window.speechSynthesis.speak(utterance);
};

export const spellWordOutLoud = (word: string): void => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  window.speechSynthesis.cancel();
  const cleanWord = word.trim().toUpperCase();
  const letters = cleanWord.split('').join(' . ');
  const sentence = `${word}! Spelled: ${letters}. ${word}!`;

  const utterance = new SpeechSynthesisUtterance(sentence);
  utterance.rate = 0.8;
  utterance.pitch = 1.15;
  window.speechSynthesis.speak(utterance);
};

export const stopSpeech = (): void => {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};
