import React from 'react';
import { Sparkles, Backpack } from 'lucide-react';
import { NavigationTab } from '../types';

interface HeaderProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  setActiveTab,
  savedCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Mascot & Brand */}
        <button
          onClick={() => setActiveTab('discover')}
          className="flex items-center space-x-2.5 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
            ⚡
          </div>
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-extrabold text-lg tracking-tight">WonderSparks</span>
              <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
            </div>
            <p className="text-xs text-indigo-100 font-medium">Kids AI Explorer & Spell Lab</p>
          </div>
        </button>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Backpack Quick Badge */}
          <button
            onClick={() => setActiveTab('saved')}
            className="flex items-center space-x-1.5 bg-yellow-400 hover:bg-yellow-300 text-yellow-950 font-bold px-3 py-1.5 rounded-xl text-xs shadow-sm transition-all active:scale-95"
            title="My Saved Backpack"
          >
            <Backpack className="w-4 h-4" />
            <span>Backpack</span>
            <span className="bg-yellow-950 text-yellow-300 px-1.5 py-0.5 rounded-full text-[10px]">
              {savedCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
