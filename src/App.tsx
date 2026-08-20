/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavigationTab, TopicDetail, HistoryItem } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DiscoverView } from './components/DiscoverView';
import { TopicDetailView } from './components/TopicDetailView';
import { ColorSpellStudio } from './components/ColorSpellStudio';
import { ChatbotView } from './components/ChatbotView';
import { SavedView } from './components/SavedView';
import { HistoryView } from './components/HistoryView';
import { RecommendationsView } from './components/RecommendationsView';
import {
  getSavedTopics,
  saveTopicToStorage,
  getHistory,
  addHistoryItem,
  fetchTopicDetails
} from './services/api';
import { playSpeech } from './services/speech';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('discover');
  const [selectedTopic, setSelectedTopic] = useState<TopicDetail | null>(null);
  const [savedTopics, setSavedTopics] = useState<TopicDetail[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isLoadingTopic, setIsLoadingTopic] = useState<boolean>(false);

  // Sync saved & history on mount
  useEffect(() => {
    setSavedTopics(getSavedTopics());
    setHistory(getHistory());
  }, []);

  const refreshSaved = () => {
    setSavedTopics(getSavedTopics());
  };

  const refreshHistory = () => {
    setHistory(getHistory());
  };

  const handleSelectTopic = async (topicIdOrTitle: string) => {
    setIsLoadingTopic(true);
    try {
      const detail = await fetchTopicDetails(topicIdOrTitle);
      setSelectedTopic(detail);

      // Track in history
      addHistoryItem({
        queryOrTopic: detail.title,
        type: 'view_topic',
        category: detail.category,
        topicId: detail.id
      });
      refreshHistory();

      if (soundEnabled) {
        playSpeech(`Opening ${detail.title}!`);
      }
    } catch (err) {
      console.error('Failed to open topic:', err);
    } finally {
      setIsLoadingTopic(false);
    }
  };

  const handleToggleSaveTopic = (topic: TopicDetail) => {
    const isNowSaved = saveTopicToStorage(topic);
    refreshSaved();
    if (soundEnabled) {
      playSpeech(isNowSaved ? `Saved ${topic.title} to your Backpack!` : `Removed ${topic.title}`);
    }
  };

  const isCurrentTopicSaved = (topicId: string) => {
    return savedTopics.some((t) => t.id === topicId || t.title.toLowerCase() === topicId.toLowerCase());
  };

  const handleOpenChatWithTopic = (topicTitle: string) => {
    setSelectedTopic(null);
    setActiveTab('chatbot');
    if (soundEnabled) {
      playSpeech(`Let's ask Sparky about ${topicTitle}!`);
    }
  };

  const handleTabChange = (tab: NavigationTab) => {
    setSelectedTopic(null); // Close topic detail when navigating tabs
    setActiveTab(tab);
    if (soundEnabled) {
      switch (tab) {
        case 'discover':
          playSpeech('Discover mode!');
          break;
        case 'colorspell':
          playSpeech('Color and Spelling Lab!');
          break;
        case 'chatbot':
          playSpeech('Chat with Sparky AI!');
          break;
        case 'foryou':
          playSpeech('Magic picks for you!');
          break;
        case 'saved':
          playSpeech('Study Backpack!');
          break;
        case 'history':
          playSpeech('Exploration log!');
          break;
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-gray-900 antialiased selection:bg-yellow-300 selection:text-yellow-950">
      {/* Top App Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        savedCount={savedTopics.length}
      />

      {/* Loading overlay when opening topic */}
      {isLoadingTopic && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-3 shadow-2xl animate-bounce">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-3xl mx-auto">
              ⚡
            </div>
            <h3 className="font-black text-lg text-gray-900">Sparking Topic...</h3>
            <p className="text-xs text-gray-500 font-medium">
              Fetching exact spelling, colors, fun facts, and quiz!
            </p>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="transition-opacity duration-200">
        {selectedTopic ? (
          <TopicDetailView
            topic={selectedTopic}
            onBack={() => setSelectedTopic(null)}
            isSaved={isCurrentTopicSaved(selectedTopic.id)}
            onToggleSave={handleToggleSaveTopic}
            onOpenChatWithTopic={handleOpenChatWithTopic}
            onSelectRelatedTopic={(title) => handleSelectTopic(title)}
            soundEnabled={soundEnabled}
          />
        ) : (
          <>
            {activeTab === 'discover' && (
              <DiscoverView
                onSelectTopic={handleSelectTopic}
                onSavedChange={refreshSaved}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === 'colorspell' && (
              <ColorSpellStudio
                onSelectTopicByName={handleSelectTopic}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === 'chatbot' && (
              <ChatbotView
                onSelectTopic={handleSelectTopic}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === 'foryou' && (
              <RecommendationsView
                history={history}
                savedTopics={savedTopics}
                onSelectTopic={handleSelectTopic}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === 'saved' && (
              <SavedView
                savedTopics={savedTopics}
                onSelectTopic={handleSelectTopic}
                onSavedChange={refreshSaved}
                soundEnabled={soundEnabled}
              />
            )}

            {activeTab === 'history' && (
              <HistoryView
                history={history}
                onSelectTopic={handleSelectTopic}
                onHistoryChange={refreshHistory}
                soundEnabled={soundEnabled}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      {!selectedTopic && (
        <BottomNav
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          savedCount={savedTopics.length}
        />
      )}
    </div>
  );
}
