import React from 'react';
import { Search, Palette, MessageSquare, Backpack, History, Sparkles } from 'lucide-react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  savedCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, savedCount }) => {
  const tabs = [
    {
      id: 'discover' as NavigationTab,
      label: 'Discover',
      icon: Search,
      color: 'text-indigo-600',
      activeBg: 'bg-indigo-50 text-indigo-700'
    },
    {
      id: 'colorspell' as NavigationTab,
      label: 'Color & Spell',
      icon: Palette,
      color: 'text-pink-600',
      activeBg: 'bg-pink-50 text-pink-700'
    },
    {
      id: 'chatbot' as NavigationTab,
      label: 'AI Buddy',
      icon: MessageSquare,
      color: 'text-purple-600',
      activeBg: 'bg-purple-50 text-purple-700'
    },
    {
      id: 'foryou' as NavigationTab,
      label: 'For You',
      icon: Sparkles,
      color: 'text-amber-600',
      activeBg: 'bg-amber-50 text-amber-700'
    },
    {
      id: 'saved' as NavigationTab,
      label: 'Backpack',
      icon: Backpack,
      color: 'text-emerald-600',
      activeBg: 'bg-emerald-50 text-emerald-700',
      badge: savedCount > 0 ? savedCount : undefined
    },
    {
      id: 'history' as NavigationTab,
      label: 'Log',
      icon: History,
      color: 'text-blue-600',
      activeBg: 'bg-blue-50 text-blue-700'
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg px-2 py-1.5 safe-area-pb">
      <div className="max-w-xl mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all relative ${
                isActive ? `${tab.activeBg} font-bold scale-105` : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-pink-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] mt-0.5 tracking-tight">{tab.label}</span>
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full bg-current mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
