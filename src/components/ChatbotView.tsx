import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Volume2, HelpCircle } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendChatMessage } from '../services/api';
import { playSpeech, spellWordOutLoud } from '../services/speech';

interface ChatbotViewProps {
  onSelectTopic: (topicIdOrName: string) => void;
  soundEnabled: boolean;
}

export const ChatbotView: React.FC<ChatbotViewProps> = ({ onSelectTopic, soundEnabled }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `👋 Hey explorer! I'm **Sparky**, your AI Wonder Buddy! ⚡\n\nAsk me about **how to spell tricky words**, **what colors mix together**, why the sky is blue, or any wild questions about animals, space, and dinosaurs! What are you curious about today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      spellingWord: 'WONDER',
      colorHex: '#8B5CF6'
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const message = textToSend || inputText;
    if (!message.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: message.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const response = await sendChatMessage(message, messages);

      const botMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'bot',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        spellingWord: response.spellingWord,
        colorHex: response.colorHex,
        relatedTopicId: response.relatedTopicId
      };

      setMessages((prev) => [...prev, botMsg]);

      if (soundEnabled) {
        // Read the first 2 sentences
        const shortText = response.text.replace(/[*#_]/g, '').slice(0, 140);
        playSpeech(shortText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const starterPrompts = [
    { label: '🎨 Spell Turquoise', text: 'How do you spell Turquoise letter by letter?' },
    { label: '🦎 Chameleon Secret', text: 'Why do Chameleons change colors?' },
    { label: '🧪 Color Mixing', text: 'What two colors do I mix to make Orange and Violet?' },
    { label: '🐾 Axolotl Power', text: 'What is an Axolotl and what is its superpower?' },
    { label: '🚀 Jupiter Storm', text: 'What is the Great Red Spot on Jupiter?' },
    { label: '🧩 Spelling Riddle', text: 'Give me a fun spelling riddle for a 10-year-old!' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col h-[calc(100vh-140px)] min-h-[500px]">
      {/* Top Bot Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 text-white shadow-sm flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-xl shadow-inner">
            🤖
          </div>
          <div>
            <h1 className="font-black text-base tracking-tight flex items-center space-x-1.5">
              <span>Sparky AI Buddy</span>
              <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
            </h1>
            <p className="text-xs text-purple-100 font-medium">
              Powered by Gemini 3.7 • 100% Kid-Safe Tutor
            </p>
          </div>
        </div>

        <button
          onClick={() => handleSend('Tell me an awesome fun fact and how to spell its topic!')}
          className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-yellow-950 font-black text-xs px-3 py-1.5 rounded-xl shadow-xs transition-all"
        >
          ✨ Random Fact
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 pb-2">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-2.5 ${
                isBot ? 'justify-start' : 'justify-end flex-row-reverse space-x-reverse'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-sm shadow-xs ${
                  isBot ? 'bg-purple-600 text-white' : 'bg-indigo-600 text-white'
                }`}
              >
                {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              <div className={`max-w-[85%] sm:max-w-md space-y-1.5`}>
                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    isBot
                      ? 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'
                      : 'bg-indigo-600 text-white font-medium rounded-tr-sm'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Bot Interactive Actions */}
                  {isBot && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 mt-2 border-t border-gray-100">
                      {msg.spellingWord && (
                        <button
                          onClick={() => spellWordOutLoud(msg.spellingWord!)}
                          className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-mono font-bold text-[11px] px-2.5 py-1 rounded-lg flex items-center space-x-1"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Spell "{msg.spellingWord}"</span>
                        </button>
                      )}

                      {msg.relatedTopicId && (
                        <button
                          onClick={() => onSelectTopic(msg.relatedTopicId!)}
                          className="bg-yellow-100 hover:bg-yellow-200 text-yellow-900 font-bold text-[11px] px-2.5 py-1 rounded-lg flex items-center space-x-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Explore Topic Details</span>
                        </button>
                      )}

                      <button
                        onClick={() => playSpeech(msg.text.replace(/[*#_]/g, ''))}
                        className="text-gray-400 hover:text-indigo-600 p-1 rounded-md"
                        title="Read message aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <span
                  className={`text-[10px] font-semibold text-gray-400 px-1 block ${
                    isBot ? 'text-left' : 'text-right'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center space-x-2 text-purple-600 bg-purple-50 p-3 rounded-2xl max-w-xs animate-pulse">
            <Bot className="w-4 h-4 animate-spin" />
            <span className="text-xs font-bold">Sparky is thinking & spelling...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Starter Prompts */}
      <div className="py-2 overflow-x-auto scrollbar-none flex gap-1.5 flex-shrink-0">
        {starterPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.text)}
            className="flex-shrink-0 bg-white hover:bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold px-3 py-1.5 rounded-xl shadow-2xs transition-all active:scale-95"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="relative flex items-center mt-1 flex-shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask Sparky anything (e.g. How to spell Turquoise?)..."
          className="w-full bg-white border-2 border-purple-200 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 rounded-2xl pl-4 pr-12 py-3 text-xs sm:text-sm font-semibold text-gray-800 placeholder-gray-400 shadow-sm outline-none transition-all"
        />

        <button
          type="submit"
          disabled={!inputText.trim() || loading}
          className="absolute right-2 p-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white transition-all active:scale-95"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
