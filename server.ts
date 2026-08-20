import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize GoogleGenAI SDK with required aistudio-build User-Agent
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// In-memory cache to conserve Gemini API quota
const searchCache = new Map<string, any>();
const topicCache = new Map<string, any>();
let cachedRecommendations: any = null;

// Curated backup topics for server-side fallback
const BACKUP_TOPICS = [
  {
    id: 'turquoise',
    title: 'Turquoise',
    category: 'Colors & Spellings',
    categoryEmoji: '🎨',
    shortSnippet: 'A magical blue-green gemstone color that feels like a tropical sea.',
    colorHex: '#40E0D0',
    spellingSnippet: 'T-U-R-Q-U-O-I-S-E',
    difficulty: 'Medium'
  },
  {
    id: 'magenta',
    title: 'Magenta',
    category: 'Colors & Spellings',
    categoryEmoji: '🎨',
    shortSnippet: 'An energetic extra-spectral color between red and purple that our brain creates!',
    colorHex: '#FF00FF',
    spellingSnippet: 'M-A-G-E-N-T-A',
    difficulty: 'Easy'
  },
  {
    id: 'chameleon',
    title: 'Chameleon',
    category: 'Amazing Animals',
    categoryEmoji: '🦎',
    shortSnippet: 'Master of disguise with 360-degree rotating eyes and color-shifting skin crystals.',
    colorHex: '#50C878',
    spellingSnippet: 'C-H-A-M-E-L-E-O-N',
    difficulty: 'Medium'
  },
  {
    id: 'axolotl',
    title: 'Axolotl',
    category: 'Amazing Animals',
    categoryEmoji: '🐾',
    shortSnippet: 'The smiling water dragon salamander that can regrow its own limbs and organs!',
    colorHex: '#FFB6C1',
    spellingSnippet: 'A-X-O-L-O-T-L',
    difficulty: 'Brain-Buster'
  },
  {
    id: 'jupiter',
    title: 'Jupiter',
    category: 'Cosmic Space',
    categoryEmoji: '🚀',
    shortSnippet: 'The giant king of planets with a mega-storm larger than our entire Earth!',
    colorHex: '#E5A65D',
    spellingSnippet: 'J-U-P-I-T-E-R',
    difficulty: 'Easy'
  },
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    category: 'Super Science',
    categoryEmoji: '🔬',
    shortSnippet: 'The plant recipe that turns sunshine, water, and air into sugar and clean oxygen.',
    colorHex: '#228B22',
    spellingSnippet: 'P-H-O-T-O-S-Y-N-T-H-E-S-I-S',
    difficulty: 'Brain-Buster'
  },
  {
    id: 'volcano',
    title: 'Volcano',
    category: 'Super Science',
    categoryEmoji: '🌋',
    shortSnippet: 'A mountain vent to Earth\'s molten core that shoots glowing lava and ash.',
    colorHex: '#FF4500',
    spellingSnippet: 'V-O-L-C-A-N-O',
    difficulty: 'Easy'
  },
  {
    id: 'indigo',
    title: 'Indigo',
    category: 'Colors & Spellings',
    categoryEmoji: '🎨',
    shortSnippet: 'The deep mystery blue-violet between blue and violet in the rainbow.',
    colorHex: '#4B0082',
    spellingSnippet: 'I-N-D-I-G-O',
    difficulty: 'Easy'
  }
];

function generateSynthesizedTopic(topicName: string) {
  const clean = topicName.trim();
  const word = clean.toUpperCase().replace(/[^A-Z0-9 ]/g, '');
  const letters = word.replace(/\s+/g, '').split('');
  const vowels = ['A', 'E', 'I', 'O', 'U'];
  const vowelCount = letters.filter((l) => vowels.includes(l)).length;
  const consonantCount = letters.length - vowelCount;

  return {
    id: `topic_${encodeURIComponent(clean.toLowerCase())}`,
    title: clean.charAt(0).toUpperCase() + clean.slice(1),
    category: 'Curious Wonder',
    categoryEmoji: '✨',
    shortSummary: `Discover the wonders of ${clean}! A fascinating topic packed with spelling patterns and exciting facts for kids.`,
    fullExplanation: `${clean} is an amazing subject in our universe. When you learn how to spell ${clean} and explore how it works, you train your brain to become a sharper, more creative thinker!`,
    ageAppropriateLevel: 'Ages 8-12',
    spelling: {
      word: word,
      letters: letters,
      syllables: [clean],
      phonetic: clean.toLowerCase(),
      vowelCount: vowelCount,
      consonantCount: consonantCount,
      mnemonic: `Remember ${clean.toUpperCase()}: ${letters.slice(0, 5).join('-')}!`,
      commonMistakes: [clean.slice(0, -1)],
      rhymesWith: []
    },
    color: {
      name: 'Electric Blue',
      hex: '#4F46E5',
      rgb: 'rgb(79, 70, 229)',
      category: 'cool',
      colorMix: 'Sky Blue + Violet Indigo',
      funTrivia: 'Blue is a color known for inspiring deep curiosity and creativity!',
      mood: 'Bright, curious & energetic'
    },
    funFacts: [
      `Learning how to spell "${word}" helps improve memory and reading confidence.`,
      `The word "${word}" has ${letters.length} letters, with ${vowelCount} vowels and ${consonantCount} consonants.`,
      `Curious explorers who ask questions about ${clean} discover incredible new connections!`
    ],
    didYouKnow: `Every new word like ${clean} activates multiple visual and phonics regions in your brain!`,
    quiz: [
      {
        id: 'q_syn1',
        question: `How many letters are in the exact spelling of "${word}"?`,
        options: [`${letters.length} letters`, `${letters.length + 2} letters`, `${Math.max(1, letters.length - 1)} letters`, '20 letters'],
        correctIndex: 0,
        explanation: `Great counting! "${word}" is spelled with exactly ${letters.length} letters.`
      },
      {
        id: 'q_syn2',
        question: `Which letter begins the word "${word}"?`,
        options: [letters[0] || 'A', 'Z', 'X', 'Q'],
        correctIndex: 0,
        explanation: `Awesome! "${word}" starts with the letter ${letters[0] || 'A'}.`
      }
    ],
    relatedTopics: ['Turquoise', 'Chameleon', 'Jupiter', 'Photosynthesis'],
    tags: ['learning', 'spelling', 'curiosity']
  };
}

// 1. Search Topics Endpoint
app.post('/api/gemini/search', async (req: Request, res: Response): Promise<void> => {
  const { query, category } = req.body;
  const cleanQuery = (query || '').trim().toLowerCase();
  const cacheKey = `${cleanQuery}_${category || 'all'}`;

  if (searchCache.has(cacheKey)) {
    res.json(searchCache.get(cacheKey));
    return;
  }

  // If query is empty or matches backup topics, return quickly
  if (!cleanQuery) {
    let filtered = BACKUP_TOPICS;
    if (category && category !== 'all') {
      filtered = BACKUP_TOPICS.filter((t) => t.category.toLowerCase().includes(category.toLowerCase()));
    }
    const result = { results: filtered.length > 0 ? filtered : BACKUP_TOPICS };
    searchCache.set(cacheKey, result);
    res.json(result);
    return;
  }

  // Check if query matches backup topics directly
  const directMatches = BACKUP_TOPICS.filter((t) =>
    t.title.toLowerCase().includes(cleanQuery) ||
    t.shortSnippet.toLowerCase().includes(cleanQuery) ||
    t.category.toLowerCase().includes(cleanQuery)
  );

  if (directMatches.length > 0) {
    const result = { results: directMatches };
    searchCache.set(cacheKey, result);
    res.json(result);
    return;
  }

  // If no direct matches and AI is available, query Gemini
  if (ai) {
    try {
      const prompt = `You are an educational search engine tailored for 8-12 year old kids.
The user searched for: "${cleanQuery}" ${category && category !== 'all' ? `in category: ${category}` : ''}.
Return a JSON array with 4-6 exciting, kid-friendly topic search results. Include exact spelling snippets, color associations (hex codes), and simple summaries.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an enthusiastic, safe, kid-friendly encyclopedia and tutor for 10-year-olds. Always output valid JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              results: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    categoryEmoji: { type: Type.STRING },
                    shortSnippet: { type: Type.STRING },
                    colorHex: { type: Type.STRING },
                    spellingSnippet: { type: Type.STRING },
                    difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Brain-Buster'] }
                  },
                  required: ['id', 'title', 'category', 'categoryEmoji', 'shortSnippet', 'colorHex', 'spellingSnippet', 'difficulty']
                }
              }
            },
            required: ['results']
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      if (parsed && Array.isArray(parsed.results) && parsed.results.length > 0) {
        searchCache.set(cacheKey, parsed);
        res.json(parsed);
        return;
      }
    } catch (error: any) {
      console.warn('Gemini Search fallback triggered (Rate limit / Quota):', error?.status || error?.message || 'Quota exceeded');
    }
  }

  // Graceful fallback response when quota exceeded or AI unavailable
  const fallbackResult = {
    results: [
      {
        id: `topic_${encodeURIComponent(cleanQuery)}`,
        title: query.charAt(0).toUpperCase() + query.slice(1),
        category: 'Curious Wonder',
        categoryEmoji: '✨',
        shortSnippet: `Learn all about ${query} with exact spelling, pronunciation, and exciting fun facts!`,
        colorHex: '#4F46E5',
        spellingSnippet: cleanQuery.toUpperCase().split('').join('-'),
        difficulty: cleanQuery.length > 8 ? 'Brain-Buster' : cleanQuery.length > 5 ? 'Medium' : 'Easy'
      },
      ...BACKUP_TOPICS.slice(0, 3)
    ]
  };
  searchCache.set(cacheKey, fallbackResult);
  res.json(fallbackResult);
});

// 2. Topic Details Endpoint
app.post('/api/gemini/topic', async (req: Request, res: Response): Promise<void> => {
  const { topic } = req.body;
  const cleanTopic = (topic || '').trim();
  const cacheKey = cleanTopic.toLowerCase();

  if (topicCache.has(cacheKey)) {
    res.json(topicCache.get(cacheKey));
    return;
  }

  if (ai) {
    try {
      const prompt = `Create a comprehensive, fun, and educational topic guide for a 10-year-old on the topic: "${cleanTopic}".
Include:
1. Exact Spelling breakdown: word in all caps, array of individual letters, syllable separation, phonetic guide, vowel count, consonant count, and a catchy mnemonic memory trick to never misspell it.
2. Color Profile: an associated theme color with name, hex code, rgb string, mood, and fun color trivia (or color mixing formula if it is a color!).
3. Kid-friendly simple overview (2-3 sentences).
4. Full explanation that makes it exciting and easy to grasp for 5th graders.
5. 4 mind-blowing fun facts with emojis.
6. A "Did You Know?" jaw-dropper.
7. 3 multiple-choice quiz questions with encouraging explanations.
8. 4 related topic suggestions.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are WonderSparks, the world\'s most engaging learning companion for 10-year-olds. Generate safe, high-energy, accurate educational data in structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              categoryEmoji: { type: Type.STRING },
              shortSummary: { type: Type.STRING },
              fullExplanation: { type: Type.STRING },
              ageAppropriateLevel: { type: Type.STRING },
              spelling: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  letters: { type: Type.ARRAY, items: { type: Type.STRING } },
                  syllables: { type: Type.ARRAY, items: { type: Type.STRING } },
                  phonetic: { type: Type.STRING },
                  vowelCount: { type: Type.INTEGER },
                  consonantCount: { type: Type.INTEGER },
                  mnemonic: { type: Type.STRING },
                  commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
                  rhymesWith: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['word', 'letters', 'syllables', 'phonetic', 'vowelCount', 'consonantCount', 'mnemonic']
              },
              color: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  hex: { type: Type.STRING },
                  rgb: { type: Type.STRING },
                  category: { type: Type.STRING },
                  colorMix: { type: Type.STRING },
                  funTrivia: { type: Type.STRING },
                  mood: { type: Type.STRING }
                },
                required: ['name', 'hex', 'rgb', 'category', 'funTrivia', 'mood']
              },
              funFacts: { type: Type.ARRAY, items: { type: Type.STRING } },
              didYouKnow: { type: Type.STRING },
              quiz: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING }
                  },
                  required: ['id', 'question', 'options', 'correctIndex', 'explanation']
                }
              },
              relatedTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['id', 'title', 'category', 'categoryEmoji', 'shortSummary', 'fullExplanation', 'spelling', 'color', 'funFacts', 'didYouKnow', 'quiz', 'relatedTopics', 'tags']
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      if (parsed && parsed.title) {
        topicCache.set(cacheKey, parsed);
        res.json(parsed);
        return;
      }
    } catch (error: any) {
      console.warn('Gemini Topic Details fallback triggered (Rate limit / Quota):', error?.status || error?.message || 'Quota exceeded');
    }
  }

  // Fallback synthesized topic
  const fallback = generateSynthesizedTopic(cleanTopic);
  topicCache.set(cacheKey, fallback);
  res.json(fallback);
});

// 3. Smart Recommendations Endpoint
app.post('/api/gemini/recommendations', async (req: Request, res: Response): Promise<void> => {
  if (cachedRecommendations) {
    res.json(cachedRecommendations);
    return;
  }

  const { history, savedTopics } = req.body;
  const historyStr = Array.isArray(history) && history.length > 0 ? history.join(', ') : 'Colors, Dinosaurs, Space';
  const savedStr = Array.isArray(savedTopics) && savedTopics.length > 0 ? savedTopics.join(', ') : 'Turquoise';

  if (ai) {
    try {
      const prompt = `Based on a 10-year-old student\'s exploration history: [${historyStr}] and saved backpack topics: [${savedStr}], recommend 6 exciting new topics they will love.
Include unique colors, intriguing animals, space wonders, or science concepts with friendly reasons why it was recommended and a fun fact preview.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an intelligent learning recommendation engine for kids. Output structured JSON matching the schema.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    categoryEmoji: { type: Type.STRING },
                    reason: { type: Type.STRING },
                    colorHex: { type: Type.STRING },
                    funFactSnippet: { type: Type.STRING }
                  },
                  required: ['id', 'title', 'category', 'categoryEmoji', 'reason', 'colorHex', 'funFactSnippet']
                }
              }
            },
            required: ['recommendations']
          }
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      if (parsed && Array.isArray(parsed.recommendations) && parsed.recommendations.length > 0) {
        cachedRecommendations = parsed;
        res.json(parsed);
        return;
      }
    } catch (error: any) {
      console.warn('Gemini Recommendations fallback triggered (Rate limit / Quota):', error?.status || error?.message || 'Quota exceeded');
    }
  }

  // Curated smart fallback recommendations
  const fallbackRecs = {
    recommendations: [
      {
        id: 'rec-1',
        title: 'Turquoise',
        category: 'Colors & Spellings',
        categoryEmoji: '🎨',
        reason: 'Because you love exploring bright colors and spelling secrets!',
        colorHex: '#40E0D0',
        funFactSnippet: 'Robins lay turquoise eggs, and ancient pharaohs wore turquoise crowns!'
      },
      {
        id: 'rec-2',
        title: 'Axolotl',
        category: 'Amazing Animals',
        categoryEmoji: '🐾',
        reason: 'A superhero salamander with the power to regenerate its own limbs!',
        colorHex: '#FFB6C1',
        funFactSnippet: 'Can regrow lost limbs, tail, and organs without leaving any scar!'
      },
      {
        id: 'rec-3',
        title: 'Jupiter',
        category: 'Cosmic Space',
        categoryEmoji: '🚀',
        reason: 'Great for space explorers who love giant planets and monster storms!',
        colorHex: '#E5A65D',
        funFactSnippet: 'Has 95 moons and a swirling storm bigger than planet Earth.'
      },
      {
        id: 'rec-4',
        title: 'Magenta',
        category: 'Colors & Spellings',
        categoryEmoji: '🎨',
        reason: 'Discover the secret color your brain invents when red and blue blend!',
        colorHex: '#FF00FF',
        funFactSnippet: 'Magenta is not on the rainbow spectrum—our brain invents it!'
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
        reason: 'Fiery Earth science with hot glowing lava and floating pumice rocks!',
        colorHex: '#FF4500',
        funFactSnippet: 'Pumice rock from volcanoes is full of air bubbles and floats on water!'
      }
    ]
  };
  cachedRecommendations = fallbackRecs;
  res.json(fallbackRecs);
});

// 4. AI Chatbot "Sparky" Endpoint
app.post('/api/gemini/chat', async (req: Request, res: Response): Promise<void> => {
  const { message, history, currentTopic } = req.body;
  const userText = (message || '').trim();

  if (ai) {
    try {
      const chat = ai.chats.create({
        model: 'gemini-3.7-flash',
        config: {
          systemInstruction: `You are "Sparky", a super friendly, enthusiastic AI learning buddy and tutor for 10-year-old kids.
Your mission:
- Help kids explore any topic they are curious about (animals, space, science, inventions, history, nature).
- Emphasize EXACT SPELLING (letter-by-letter, phonics, and fun memory rhymes) and COLOR IDENTIFICATION (hex codes, RGB, color mixing).
- Speak with warmth, energetic encouragement, emojis, and clear bite-sized explanations.
- Never use complex jargon without instantly explaining it simply.
- If relevant, mention exact spellings in bold capital letters (e.g., **T-U-R-Q-U-O-I-S-E**).
${currentTopic ? `The user is currently studying the topic: "${currentTopic}".` : ''}`
        }
      });

      // Feed recent conversation history if provided
      if (Array.isArray(history) && history.length > 0) {
        for (const h of history.slice(-4)) {
          if (h.role === 'user' && h.text) {
            await chat.sendMessage({ message: h.text });
          }
        }
      }

      const response = await chat.sendMessage({ message: userText });
      const responseText = response.text || '';

      let spellingWord: string | undefined;
      const matchSpelling = responseText.match(/\b([A-Z]{3,14})\b/);
      if (matchSpelling && matchSpelling[1] && !['AND', 'THE', 'YOU', 'FOR', 'ARE', 'WHAT', 'THIS', 'THAT', 'WITH', 'FROM'].includes(matchSpelling[1])) {
        spellingWord = matchSpelling[1];
      }

      res.json({
        text: responseText,
        spellingWord: spellingWord,
        colorHex: '#8B5CF6'
      });
      return;
    } catch (error: any) {
      console.warn('Gemini Chat fallback triggered (Rate limit / Quota):', error?.status || error?.message || 'Quota exceeded');
    }
  }

  // Kid-friendly offline conversational fallback
  const lower = userText.toLowerCase();
  if (lower.includes('turquoise') || lower.includes('color') || lower.includes('spell')) {
    res.json({
      text: `🎨 High five! I love words and colors! **TURQUOISE** is spelled **T-U-R-Q-U-O-I-S-E**! Remember: wherever you see a **Q**, the letter **U** is almost always by its side! What color or word should we spell next?`,
      spellingWord: 'TURQUOISE',
      colorHex: '#40E0D0',
      relatedTopicId: 'turquoise'
    });
    return;
  }

  if (lower.includes('axolotl') || lower.includes('animal') || lower.includes('chameleon')) {
    res.json({
      text: `🦎 Animals are full of superpowers! Did you know **CHAMELEON** is spelled **C-H-A-M-E-L-E-O-N** (with a "K" sound for CH), and **AXOLOTL** is spelled **A-X-O-L-O-T-L**? What amazing creature are you curious about next?`,
      spellingWord: 'CHAMELEON',
      colorHex: '#50C878',
      relatedTopicId: 'chameleon'
    });
    return;
  }

  res.json({
    text: `⚡ That is such a curious question! I love how you think! You can explore topics in the Discover tab, practice spelling in the Color Studio, or ask me anything else about animals, space, or colors! 🚀✨`,
    colorHex: '#8B5CF6'
  });
});

// Vite middleware in dev or static files in prod
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`✨ WonderSparks server listening on port ${PORT}`);
  });
}

setupServer();
