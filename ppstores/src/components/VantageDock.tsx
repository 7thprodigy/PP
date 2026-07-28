import React from 'react';
import { Language, Currency } from '../types';
import { translations } from '../data/translations';

interface VantageDockProps {
  activeTab: 'radar' | 'shop' | 'passport' | 'emergency' | 'admin';
  setActiveTab: (tab: 'radar' | 'shop' | 'passport' | 'emergency' | 'admin') => void;
  onGoHome: () => void;
  currentLang: Language;
}

export const VantageDock: React.FC<VantageDockProps> = ({
  activeTab,
  setActiveTab,
  onGoHome,
  currentLang,
}) => {
  const t = translations[currentLang];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-lg mx-auto">
      {/* Outer Vantage Glow Container */}
      <div className="relative rounded-3xl p-1.5 bg-gradient-to-r from-amber-600/40 via-orange-500/50 to-amber-700/40 shadow-[0_12px_40px_rgba(0,0,0,0.85)] border border-amber-500/40 backdrop-blur-2xl">
        
        {/* Inner Floating Capsule */}
        <div className="bg-[#1C0D07]/95 rounded-[22px] px-2 sm:px-4 py-2 flex items-center justify-between gap-1 sm:gap-2 border border-[#3E2314]">
          
          {/* SVG Button 1: Vantage Home */}
          <button
            onClick={onGoHome}
            className="flex flex-col items-center justify-center p-2 rounded-2xl transition transform active:scale-95 group text-amber-200/70 hover:text-amber-300 min-w-[44px] min-h-[44px]"
            title="PPstore Home"
          >
            <div className="relative p-1.5 rounded-xl group-hover:bg-[#2A180F] transition">
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2]" viewBox="0 0 24 24">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <span className="text-[10px] font-bold tracking-tight mt-0.5">Home</span>
          </button>

          {/* SVG Button 2: Radar Track (Vantage Sweep SVG) */}
          <button
            onClick={() => setActiveTab('radar')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition transform active:scale-95 relative min-w-[44px] min-h-[44px] ${
              activeTab === 'radar'
                ? 'text-slate-950 font-black'
                : 'text-amber-200/70 hover:text-amber-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-xl transition ${
              activeTab === 'radar'
                ? 'bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 shadow-md shadow-amber-500/40 ring-2 ring-amber-300/80'
                : 'group-hover:bg-[#2A180F]'
            }`}>
              {/* Radar Wave SVG */}
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
                <circle cx="12" cy="12" r="2" className="fill-current" />
                <line x1="12" y1="12" x2="18" y2="6" strokeDasharray="1 1" />
              </svg>
              {activeTab === 'radar' && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-200 rounded-full animate-ping" />
              )}
            </div>
            <span className={`text-[10px] tracking-tight mt-0.5 ${activeTab === 'radar' ? 'text-amber-300 font-extrabold' : 'text-amber-200/70'}`}>
              Radar
            </span>
          </button>

          {/* SVG Button 3: Exotic Shop (Vantage Diamond/Bag SVG) */}
          <button
            onClick={() => setActiveTab('shop')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition transform active:scale-95 relative min-w-[44px] min-h-[44px] ${
              activeTab === 'shop'
                ? 'text-slate-950 font-black'
                : 'text-amber-200/70 hover:text-amber-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-xl transition ${
              activeTab === 'shop'
                ? 'bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 shadow-md shadow-amber-500/40 ring-2 ring-amber-300/80'
                : 'group-hover:bg-[#2A180F]'
            }`}>
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </div>
            <span className={`text-[10px] tracking-tight mt-0.5 ${activeTab === 'shop' ? 'text-amber-300 font-extrabold' : 'text-amber-200/70'}`}>
              Shop
            </span>
          </button>

          {/* SVG Button 4: Passport Badge */}
          <button
            onClick={() => setActiveTab('passport')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition transform active:scale-95 relative min-w-[44px] min-h-[44px] ${
              activeTab === 'passport'
                ? 'text-slate-950 font-black'
                : 'text-amber-200/70 hover:text-amber-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-xl transition ${
              activeTab === 'passport'
                ? 'bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 shadow-md shadow-amber-500/40 ring-2 ring-amber-300/80'
                : 'group-hover:bg-[#2A180F]'
            }`}>
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <circle cx="12" cy="11" r="2.5" />
              </svg>
            </div>
            <span className={`text-[10px] tracking-tight mt-0.5 ${activeTab === 'passport' ? 'text-amber-300 font-extrabold' : 'text-amber-200/70'}`}>
              Passport
            </span>
          </button>

          {/* SVG Button 5: AI Vet Emergency */}
          <button
            onClick={() => setActiveTab('emergency')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition transform active:scale-95 relative min-w-[44px] min-h-[44px] ${
              activeTab === 'emergency'
                ? 'text-white font-black'
                : 'text-rose-400 hover:text-rose-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-xl transition ${
              activeTab === 'emergency'
                ? 'bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 shadow-md shadow-rose-600/50 ring-2 ring-rose-300/80'
                : 'bg-rose-950/40 border border-rose-900/50'
            }`}>
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <span className={`text-[10px] tracking-tight mt-0.5 ${activeTab === 'emergency' ? 'text-rose-300 font-extrabold' : 'text-rose-400/80'}`}>
              AI Vet
            </span>
          </button>

          {/* SVG Button 6: Admin Security */}
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center justify-center p-2 rounded-2xl transition transform active:scale-95 relative min-w-[44px] min-h-[44px] ${
              activeTab === 'admin'
                ? 'text-amber-300 font-black'
                : 'text-amber-200/70 hover:text-amber-300'
            }`}
          >
            <div className={`relative p-1.5 rounded-xl transition ${
              activeTab === 'admin'
                ? 'bg-[#3D2314] border border-amber-500 shadow-md shadow-amber-900/50 ring-2 ring-amber-400/60 text-amber-300'
                : 'group-hover:bg-[#2A180F]'
            }`}>
              <svg className="w-5 h-5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <span className={`text-[10px] tracking-tight mt-0.5 ${activeTab === 'admin' ? 'text-amber-300 font-extrabold' : 'text-amber-200/70'}`}>
              Admin
            </span>
          </button>

        </div>
      </div>
    </div>
  );
};
