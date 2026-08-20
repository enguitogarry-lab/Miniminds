export type NavigationTab = 'discover' | 'colorspell' | 'chatbot' | 'saved' | 'history' | 'foryou';

export interface SpellingDetail {
  word: string;
  letters: string[];
  syllables: string[];
  phonetic: string;
  vowelCount: number;
  consonantCount: number;
  mnemonic: string;
  commonMistakes?: string[];
  rhymesWith?: string[];
}

export interface ColorDetail {
  name: string;
  hex: string;
  rgb: string;
  category: 'primary' | 'secondary' | 'tertiary' | 'nature' | 'warm' | 'cool' | 'pastel' | 'neon';
  colorMix?: string; // e.g. "Blue + Yellow"
  funTrivia: string;
  mood: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicDetail {
  id: string;
  title: string;
  category: string;
  categoryEmoji: string;
  shortSummary: string;
  fullExplanation: string;
  ageAppropriateLevel: string; // "Ages 8-12"
  spelling: SpellingDetail;
  color?: ColorDetail;
  funFacts: string[];
  didYouKnow: string;
  quiz: QuizQuestion[];
  relatedTopics: string[];
  tags: string[];
  createdAt?: string;
}

export interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  categoryEmoji: string;
  shortSnippet: string;
  colorHex?: string;
  spellingSnippet: string;
  difficulty: 'Easy' | 'Medium' | 'Brain-Buster';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  relatedTopicId?: string;
  spellingWord?: string;
  colorHex?: string;
}

export interface HistoryItem {
  id: string;
  queryOrTopic: string;
  type: 'search' | 'view_topic' | 'color_lab' | 'quiz_completed';
  timestamp: number;
  category?: string;
  topicId?: string;
  score?: number;
}

export interface RecommendationItem {
  id: string;
  title: string;
  category: string;
  categoryEmoji: string;
  reason: string;
  colorHex: string;
  funFactSnippet: string;
}
