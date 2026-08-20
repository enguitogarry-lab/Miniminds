import { TopicDetail, SearchResultItem, RecommendationItem, ChatMessage, HistoryItem } from '../types';
import { CURATED_TOPICS, COLOR_SPELL_LIST } from './curatedData';

const STORAGE_SAVED_KEY = 'wondersparks_saved_topics_v1';
const STORAGE_HISTORY_KEY = 'wondersparks_history_v1';

// Helper to safely perform fetch with timeout
async function safeFetchJson<T>(url: string, body: any, timeoutMs = 3500): Promise<T | null> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    clearTimeout(id);

    if (!response.ok) {
      return null;
    }
    return (await response.json()) as T;
  } catch {
    clearTimeout(id);
    return null;
  }
}

// Local storage helpers with bulletproof error handling for Android WebView
export const getSavedTopics = (): TopicDetail[] => {
  try {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_SAVED_KEY) : null;
    if (!raw) return [CURATED_TOPICS[0]]; // Save Turquoise by default so backpack isn't empty!
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [CURATED_TOPICS[0]];
  } catch {
    return [CURATED_TOPICS[0]];
  }
};

export const saveTopicToStorage = (topic: TopicDetail): boolean => {
  try {
    if (typeof window === 'undefined') return false;
    const current = getSavedTopics();
    const exists = current.some((t) => t.id === topic.id || t.title.toLowerCase() === topic.title.toLowerCase());
    let updated: TopicDetail[];
    if (exists) {
      updated = current.filter((t) => t.id !== topic.id && t.title.toLowerCase() !== topic.title.toLowerCase());
    } else {
      updated = [topic, ...current];
    }
    localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(updated));
    return !exists;
  } catch {
    return false;
  }
};

export const isTopicSaved = (topicIdOrTitle: string): boolean => {
  try {
    const current = getSavedTopics();
    return current.some(
      (t) => t.id === topicIdOrTitle || t.title.toLowerCase() === topicIdOrTitle.toLowerCase()
    );
  } catch {
    return false;
  }
};

export const getHistory = (): HistoryItem[] => {
  try {
    if (typeof window === 'undefined') return [];
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) {
      return [
        {
          id: 'hist-init-1',
          queryOrTopic: 'Turquoise',
          type: 'view_topic',
          timestamp: Date.now() - 1000 * 60 * 30,
          category: 'Colors & Spellings',
          topicId: 'turquoise'
        },
        {
          id: 'hist-init-2',
          queryOrTopic: 'Chameleon',
          type: 'view_topic',
          timestamp: Date.now() - 1000 * 60 * 90,
          category: 'Amazing Animals',
          topicId: 'chameleon'
        }
      ];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const addHistoryItem = (item: Omit<HistoryItem, 'id' | 'timestamp'>): void => {
  try {
    if (typeof window === 'undefined') return;
    const history = getHistory();
    const newItem: HistoryItem = {
      ...item,
      id: `hist_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: Date.now()
    };
    // Keep max 50 recent items without immediate duplicates
    const updated = [newItem, ...history.filter((h) => h.queryOrTopic !== item.queryOrTopic).slice(0, 49)];
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to save history item:', err);
  }
};

export const clearHistoryStorage = (): void => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify([]));
    }
  } catch {}
};

// Client side in-memory caching
const clientSearchCache = new Map<string, SearchResultItem[]>();
const clientTopicCache = new Map<string, TopicDetail>();
let clientRecommendationsCache: RecommendationItem[] | null = null;

// Search function with multi-level fallback (works 100% online & offline)
export async function searchTopics(query: string, categoryFilter?: string): Promise<SearchResultItem[]> {
  const cleanQuery = (query || '').trim().toLowerCase();
  const activeCategory = categoryFilter || 'all';
  const cacheKey = `${cleanQuery}_${activeCategory}`;

  if (clientSearchCache.has(cacheKey)) {
    return clientSearchCache.get(cacheKey)!;
  }

  // 1. If search query is empty, return matching curated topics instantly
  if (!cleanQuery) {
    let localMatches = CURATED_TOPICS;
    if (activeCategory !== 'all') {
      localMatches = CURATED_TOPICS.filter((t) =>
        t.category.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }
    const results = localMatches.map((t) => ({
      id: t.id,
      title: t.title,
      category: t.category,
      categoryEmoji: t.categoryEmoji,
      shortSnippet: t.shortSummary,
      colorHex: t.color?.hex || '#8B5CF6',
      spellingSnippet: t.spelling.letters.join('-'),
      difficulty: t.spelling.letters.length > 8 ? 'Brain-Buster' : t.spelling.letters.length > 5 ? 'Medium' : 'Easy'
    })) as SearchResultItem[];
    clientSearchCache.set(cacheKey, results);
    return results;
  }

  // 2. Try server API if accessible (for web / full-stack deployment)
  const apiData = await safeFetchJson<{ results: SearchResultItem[] }>('/api/gemini/search', {
    query: cleanQuery,
    category: activeCategory
  });

  if (apiData && Array.isArray(apiData.results) && apiData.results.length > 0) {
    clientSearchCache.set(cacheKey, apiData.results);
    return apiData.results;
  }

  // 3. Fallback / Offline local curated matching
  let matches = CURATED_TOPICS.filter((t) => {
    const matchesCat = activeCategory === 'all' || t.category.toLowerCase().includes(activeCategory.toLowerCase());
    return (
      matchesCat &&
      (t.title.toLowerCase().includes(cleanQuery) ||
        t.shortSummary.toLowerCase().includes(cleanQuery) ||
        t.tags.some((tag) => tag.toLowerCase().includes(cleanQuery)) ||
        t.spelling.word.toLowerCase().includes(cleanQuery))
    );
  });

  // 4. If query is a custom word not found in curated list, generate a high-quality educational entry
  if (matches.length === 0) {
    const upperWord = cleanQuery.toUpperCase().replace(/[^A-Z]/g, '') || cleanQuery.toUpperCase();
    const letters = upperWord.split('');
    const colorMatch = COLOR_SPELL_LIST.find((c) => c.name.toLowerCase() === cleanQuery);

    const syntheticResults: SearchResultItem[] = [
      {
        id: `topic_${encodeURIComponent(cleanQuery)}`,
        title: query.charAt(0).toUpperCase() + query.slice(1),
        category: colorMatch ? 'Colors & Spellings' : 'Curious Wonder',
        categoryEmoji: colorMatch ? '🎨' : '✨',
        shortSnippet: `Discover everything about ${query} with pronunciation, spelling breakdown, and fun facts!`,
        colorHex: colorMatch ? colorMatch.hex : '#3B82F6',
        spellingSnippet: letters.join('-'),
        difficulty: letters.length > 8 ? 'Brain-Buster' : letters.length > 5 ? 'Medium' : 'Easy'
      },
      ...CURATED_TOPICS.slice(0, 3).map((t) => ({
        id: t.id,
        title: t.title,
        category: t.category,
        categoryEmoji: t.categoryEmoji,
        shortSnippet: t.shortSummary,
        colorHex: t.color?.hex || '#8B5CF6',
        spellingSnippet: t.spelling.letters.join('-'),
        difficulty: (t.spelling.letters.length > 8 ? 'Brain-Buster' : t.spelling.letters.length > 5 ? 'Medium' : 'Easy') as any
      }))
    ];
    clientSearchCache.set(cacheKey, syntheticResults);
    return syntheticResults;
  }

  const mapped = matches.map((t) => ({
    id: t.id,
    title: t.title,
    category: t.category,
    categoryEmoji: t.categoryEmoji,
    shortSnippet: t.shortSummary,
    colorHex: t.color?.hex || '#8B5CF6',
    spellingSnippet: t.spelling.letters.join('-'),
    difficulty: t.spelling.letters.length > 8 ? 'Brain-Buster' : t.spelling.letters.length > 5 ? 'Medium' : 'Easy'
  })) as SearchResultItem[];

  clientSearchCache.set(cacheKey, mapped);
  return mapped;
}

export async function fetchTopicDetails(topicIdOrTitle: string): Promise<TopicDetail> {
  const cleanKey = (topicIdOrTitle || '').trim().toLowerCase();

  // Check client cache first
  if (clientTopicCache.has(cleanKey)) {
    return clientTopicCache.get(cleanKey)!;
  }

  // Check curated first for instant zero-latency load
  const existing = CURATED_TOPICS.find((t) => t.id.toLowerCase() === cleanKey || t.title.toLowerCase() === cleanKey);
  if (existing) {
    clientTopicCache.set(cleanKey, existing);
    return existing;
  }

  // Call backend API if online
  const apiData = await safeFetchJson<TopicDetail>('/api/gemini/topic', { topic: topicIdOrTitle });
  if (apiData && apiData.title) {
    clientTopicCache.set(cleanKey, apiData);
    return apiData;
  }

  // Generate fallback rich educational topic
  const cleanTitle = topicIdOrTitle.replace(/^topic_/, '');
  const decodedTitle = decodeURIComponent(cleanTitle);
  const word = decodedTitle.toUpperCase().replace(/[^A-Z0-9 ]/g, '') || decodedTitle.toUpperCase();
  const letters = word.replace(/\s+/g, '').split('');
  const vowels = ['A', 'E', 'I', 'O', 'U'];
  const vowelCount = letters.filter((l) => vowels.includes(l)).length;
  const consonantCount = Math.max(0, letters.length - vowelCount);

  const fallback: TopicDetail = {
    id: `custom_${Date.now()}`,
    title: decodedTitle.charAt(0).toUpperCase() + decodedTitle.slice(1),
    category: 'Curious Exploration',
    categoryEmoji: '🚀',
    shortSummary: `An exciting look into ${decodedTitle} designed specially for curious young minds!`,
    fullExplanation: `${decodedTitle} is a fascinating topic filled with amazing science, history, and wonder. When you explore ${decodedTitle}, you learn how different parts fit together in our universe!`,
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: word,
      letters: letters.length > 0 ? letters : [word],
      syllables: [word],
      phonetic: word.toLowerCase(),
      vowelCount: vowelCount,
      consonantCount: consonantCount,
      mnemonic: `Remember the letters in order: ${letters.slice(0, 5).join(' - ')}!`,
      commonMistakes: [decodedTitle.slice(0, -1)]
    },
    color: {
      name: 'Electric Blue',
      hex: '#3B82F6',
      rgb: 'rgb(59, 130, 246)',
      category: 'cool',
      funTrivia: 'Blue is one of the rarest colors found in living nature!',
      mood: 'Curious & energetic'
    },
    funFacts: [
      `Did you know that exploring ${decodedTitle} sparks new neural pathways in your brain?`,
      `The letters ${letters.slice(0, 3).join(', ')} start the special word ${word}.`,
      `Scientists and researchers study ${decodedTitle} all over the world.`
    ],
    didYouKnow: `Every time you learn the exact spelling of a new word like ${word}, your reading speed improves!`,
    quiz: [
      {
        id: 'q_gen1',
        question: `How many letters are in the exact spelling of "${word}"?`,
        options: [`${letters.length} letters`, `${letters.length + 2} letters`, `${Math.max(1, letters.length - 1)} letters`, '100 letters'],
        correctIndex: 0,
        explanation: `Great counting! "${word}" contains exactly ${letters.length} letters!`
      }
    ],
    relatedTopics: ['Turquoise', 'Jupiter', 'Axolotl', 'Photosynthesis'],
    tags: ['curiosity', 'learning', 'spelling']
  };

  clientTopicCache.set(cleanKey, fallback);
  return fallback;
}

export async function fetchRecommendations(history: HistoryItem[], saved: TopicDetail[]): Promise<RecommendationItem[]> {
  if (clientRecommendationsCache) {
    return clientRecommendationsCache;
  }

  const historyTopics = history.map((h) => h.queryOrTopic);
  const savedTopics = saved.map((s) => s.title);

  const apiData = await safeFetchJson<{ recommendations: RecommendationItem[] }>('/api/gemini/recommendations', {
    history: historyTopics,
    savedTopics
  });

  if (apiData && Array.isArray(apiData.recommendations) && apiData.recommendations.length > 0) {
    clientRecommendationsCache = apiData.recommendations;
    return apiData.recommendations;
  }

  // Curated smart recommendations
  const fallbackList: RecommendationItem[] = [
    {
      id: 'rec-1',
      title: 'Turquoise',
      category: 'Colors & Spellings',
      categoryEmoji: '🎨',
      reason: 'Because you love discovering vibrant colors & spelling tricks!',
      colorHex: '#40E0D0',
      funFactSnippet: 'Robins lay turquoise eggs, and ancient pharaohs wore turquoise crowns!'
    },
    {
      id: 'rec-2',
      title: 'Axolotl',
      category: 'Amazing Animals',
      categoryEmoji: '🐾',
      reason: 'A superhero salamander with the power to regenerate!',
      colorHex: '#FFB6C1',
      funFactSnippet: 'Can regrow lost limbs, tail, and organs without leaving any scar!'
    },
    {
      id: 'rec-3',
      title: 'Jupiter',
      category: 'Cosmic Space',
      categoryEmoji: '🚀',
      reason: 'Great for space explorers who love giant planets & moons!',
      colorHex: '#E5A65D',
      funFactSnippet: 'Has 95 moons and a swirling storm bigger than planet Earth.'
    },
    {
      id: 'rec-4',
      title: 'Magenta',
      category: 'Colors & Spellings',
      categoryEmoji: '🎨',
      reason: 'Discover the secret color your brain invents!',
      colorHex: '#FF00FF',
      funFactSnippet: 'Magenta is not on the rainbow spectrum—our brain blends red and blue!'
    },
    {
      id: 'rec-5',
      title: 'Photosynthesis',
      category: 'Super Science',
      categoryEmoji: '🔬',
      reason: 'Master the giant 14-letter word that keeps all of Earth breathing!',
      colorHex: '#22C55E',
      funFactSnippet: 'Turns sunlight and water into plant sugar and fresh clean oxygen.'
    },
    {
      id: 'rec-6',
      title: 'Volcano',
      category: 'Super Science',
      categoryEmoji: '🌋',
      reason: 'Earth science with hot lava, pumice rocks, and mountain vents!',
      colorHex: '#FF4500',
      funFactSnippet: 'Pumice rock from volcanoes is full of air bubbles and floats on water!'
    }
  ];

  clientRecommendationsCache = fallbackList;
  return fallbackList;
}

export async function sendChatMessage(
  message: string,
  chatHistory: ChatMessage[],
  currentTopic?: string
): Promise<{ text: string; spellingWord?: string; colorHex?: string; relatedTopicId?: string }> {
  const formattedHistory = chatHistory.map((m) => ({
    role: m.sender === 'user' ? 'user' : 'model',
    text: m.text
  }));

  const apiData = await safeFetchJson<{ text: string; spellingWord?: string; colorHex?: string; relatedTopicId?: string }>(
    '/api/gemini/chat',
    {
      message,
      history: formattedHistory,
      currentTopic
    }
  );

  if (apiData && apiData.text) {
    return apiData;
  }

  // Friendly offline fallback responses
  const lower = message.toLowerCase();
  if (lower.includes('color') || lower.includes('spelling') || lower.includes('spell')) {
    return {
      text: `🎨 High five! I love words and colors! Did you know **TURQUOISE** is spelled **T-U-R-Q-U-O-I-S-E**? Whenever you see a **Q**, there's almost always a **U** right next to it! What color or word should we spell next?`,
      spellingWord: 'TURQUOISE',
      colorHex: '#40E0D0',
      relatedTopicId: 'turquoise'
    };
  }

  if (lower.includes('animal') || lower.includes('axolotl') || lower.includes('chameleon')) {
    return {
      text: `🦎 Animals are so awesome! Have you checked out the **Axolotl** (A-X-O-L-O-T-L) or the color-shifting **Chameleon** (C-H-A-M-E-L-E-O-N)? Ask me any question and I'll break it down super simply!`,
      spellingWord: 'CHAMELEON',
      colorHex: '#50C878',
      relatedTopicId: 'chameleon'
    };
  }

  return {
    text: `🌟 That is such a curious question! I love how you think! You can explore topics in the Discover tab, practice spelling in the Color Studio, or ask me anything else about animals, space, or colors! 🚀✨`,
    colorHex: '#8B5CF6'
  };
}
