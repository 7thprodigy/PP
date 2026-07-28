import React from 'react';
import { Shield, Radio, ShoppingBag, Globe, DollarSign, Sun, Moon, Cpu, Wifi, WifiOff, Home, User as UserIcon, LogOut } from 'lucide-react';
import { Language, Currency, DogProfile, User } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  currentCurrency: Currency;
  onCurrencyChange: (cur: Currency) => void;
  dogs: DogProfile[];
  activeDogId: string;
  onSelectDog: (id: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isBleConnected: boolean;
  onToggleBle: () => void;
  onGoHome: () => void;
  currentUser: User | null;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  currentCurrency,
  onCurrencyChange,
  dogs,
  activeDogId,
  onSelectDog,
  cartCount,
  onOpenCart,
  theme,
  onToggleTheme,
  isBleConnected,
  onToggleBle,
  onGoHome,
  currentUser,
  onLogout
}) => {
  const t = translations[currentLang];
  const activeDog = dogs.find(d => d.id === activeDogId) || dogs[0];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#21120B]/90 border-b border-[#3E2314] text-amber-50 shadow-xl transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={onGoHome}
            className="flex items-center gap-2 sm:gap-3 group text-left transition transform hover:scale-102"
            title="Return to PPstore Home"
          >
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-amber-300 p-0.5 shadow-lg shadow-amber-900/30 group-hover:shadow-amber-600/40 transition">
              <div className="w-full h-full bg-[#2A170E] rounded-[10px] flex items-center justify-center font-black text-amber-300 text-sm sm:text-base">
                PP
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-emerald-500 rounded-full border-2 border-[#180E09]" title="Radar Active" />
            </div>
            <div>
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="font-black text-base sm:text-lg tracking-wider text-amber-50 group-hover:text-amber-300 transition">
                  PP<span className="text-amber-400">store</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-[#3A2012] text-amber-300 border border-amber-800/60">
                  Precision Pet
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-amber-200/60 -mt-0.5 font-medium">
                {t.tagline}
              </p>
            </div>
          </button>

          {/* Home button */}
          <button
            onClick={onGoHome}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#2A180F] hover:bg-[#382014] border border-[#4A2B1A] text-xs font-bold text-amber-100 transition ml-1"
          >
            <Home className="w-3.5 h-3.5 text-amber-400" />
            <span>Home</span>
          </button>
        </div>

        {/* Center: Active Dog Dropdown & BLE Status */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Active Dog Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#2A180F] border border-[#4A2B1A] rounded-xl px-2 py-1 transition sm:max-w-none">
            <img
              src={activeDog.avatar}
              alt={activeDog.name}
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover ring-2 ring-amber-500/50 shrink-0"
            />
            <select
              value={activeDogId}
              onChange={(e) => onSelectDog(e.target.value)}
              className="bg-transparent text-xs sm:text-sm font-bold text-amber-100 focus:outline-none cursor-pointer pr-1"
            >
              {dogs.map(dog => (
                <option key={dog.id} value={dog.id} className="bg-[#1D0F08] text-amber-100">
                  {dog.name}
                </option>
              ))}
            </select>
          </div>

          {/* BLE Collar Status Button */}
          <button
            onClick={onToggleBle}
            title={isBleConnected ? t.connected : t.disconnected}
            className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
              isBleConnected
                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/60'
                : 'bg-rose-950/70 text-rose-300 border-rose-700/60'
            }`}
          >
            {isBleConnected ? <Wifi className="w-3.5 h-3.5 text-emerald-400" /> : <WifiOff className="w-3.5 h-3.5 text-rose-400" />}
            <span>{isBleConnected ? 'Collar ON' : 'Collar OFF'}</span>
          </button>
        </div>

        {/* Right Controls: Language, Currency, Theme & Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* User Profile / Logout */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 bg-[#2A180F] border border-[#4A2B1A] rounded-xl px-2 py-1">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-6 h-6 rounded-full object-cover border border-amber-400 shrink-0"
              />
              <div className="hidden xl:block text-left">
                <p className="text-[11px] font-bold text-amber-50 leading-tight">{currentUser.name}</p>
                <p className="text-[9px] text-amber-400">{currentUser.role === 'admin' ? 'Admin' : 'Owner'}</p>
              </div>
              <button
                onClick={onLogout}
                title="Sign Out"
                className="text-amber-300/70 hover:text-rose-400 p-1 rounded transition"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onGoHome}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#2A180F] hover:bg-[#382014] border border-[#4A2B1A] text-xs font-bold text-amber-300 transition"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          {/* Language Selector */}
          <div className="hidden sm:flex items-center bg-[#2A180F] border border-[#4A2B1A] rounded-xl px-1.5 py-1">
            <Globe className="w-3.5 h-3.5 text-amber-300/70 mr-0.5" />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="bg-transparent text-xs font-semibold text-amber-100 focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-[#1D0F08]">EN</option>
              <option value="ru" className="bg-[#1D0F08]">RU</option>
              <option value="es" className="bg-[#1D0F08]">ES</option>
            </select>
          </div>

          {/* Currency Selector */}
          <div className="hidden md:flex items-center bg-[#2A180F] border border-[#4A2B1A] rounded-xl px-1.5 py-1">
            <DollarSign className="w-3.5 h-3.5 text-amber-300/70 mr-0.5" />
            <select
              value={currentCurrency}
              onChange={(e) => onCurrencyChange(e.target.value as Currency)}
              className="bg-transparent text-xs font-semibold text-amber-100 focus:outline-none cursor-pointer"
            >
              <option value="USD" className="bg-[#1D0F08]">USD ($)</option>
              <option value="RUB" className="bg-[#1D0F08]">RUB (₽)</option>
              <option value="EUR" className="bg-[#1D0F08]">EUR (€)</option>
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-[#2A180F] hover:bg-[#382014] border border-[#4A2B1A] text-amber-300 transition"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-orange-400" />}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black shadow-lg shadow-amber-600/20 transition flex items-center justify-center shrink-0"
            title={t.cart}
          >
            <ShoppingBag className="w-4 h-4 text-slate-950" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
};

