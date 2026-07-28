import React, { useState, useEffect } from 'react';
import { 
  Radio, ShoppingBag, Shield, Zap, Settings, Globe, Heart, 
  Sparkles, Compass, AlertTriangle, ArrowRight, ShieldCheck, Home
} from 'lucide-react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { RadarView } from './components/RadarView';
import { ExoticShop } from './components/ExoticShop';
import { DogProfileView } from './components/DogProfileView';
import { AIEmergencyView } from './components/AIEmergencyView';
import { AdminPanel } from './components/AdminPanel';
import { CartDrawer } from './components/CartDrawer';
import { VantageDock } from './components/VantageDock';
import { Language, Currency, DogProfile, Product, CartItem, Order, User } from './types';
import { initialDogs } from './data/mockDogs';
import { initialProducts } from './data/products';
import { translations } from './data/translations';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [currentCurrency, setCurrentCurrency] = useState<Currency>('USD');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [viewMode, setViewMode] = useState<'landing' | 'portal'>('landing');
  const [activeTab, setActiveTab] = useState<'radar' | 'shop' | 'passport' | 'emergency' | 'admin'>('radar');

  // User auth state
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: 'usr_demo',
    name: 'Alex Vance',
    email: 'alex.vance@caniscore.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    role: 'owner',
    petName: 'Thor',
    joinedDate: '2025-01-15'
  });

  // Dogs & Products state
  const [dogs, setDogs] = useState<DogProfile[]>(initialDogs);
  const [activeDogId, setActiveDogId] = useState<string>(initialDogs[0].id);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isBleConnected, setIsBleConnected] = useState<boolean>(true);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: initialProducts[0], quantity: 1 } // Seed hardware collar in cart
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const t = translations[currentLang];
  const activeDog = dogs.find(d => d.id === activeDogId) || dogs[0];

  // Fetch updated products from Express server on load
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (e) {
      console.error('Error fetching products:', e);
    }
  };

  // Update dog state callback
  const handleUpdateDog = (updatedDog: DogProfile) => {
    setDogs((prev) => prev.map((d) => (d.id === updatedDog.id ? updatedDog : d)));
  };

  // Cart handlers
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
      );
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleGoHome = () => {
    if (currentUser) {
      setViewMode('portal');
      setActiveTab('radar');
    } else {
      setViewMode('landing');
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#180E09] text-amber-50' : 'bg-[#FAF6EE] text-[#23140C]'
    }`}>
      
      {/* App Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        dogs={dogs}
        activeDogId={activeDogId}
        onSelectDog={setActiveDogId}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        isBleConnected={isBleConnected}
        onToggleBle={() => setIsBleConnected(!isBleConnected)}
        onGoHome={handleGoHome}
        currentUser={currentUser}
        onLogout={() => {
          setCurrentUser(null);
          setViewMode('landing');
        }}
      />

      {/* Main View Display: Landing Home or Portal Tabs */}
      {viewMode === 'landing' && !currentUser ? (
        <LandingPage
          currentLang={currentLang}
          onLogin={(user) => {
            setCurrentUser(user);
            setViewMode('portal');
            setActiveTab('radar');
          }}
          onEnterPortal={() => setViewMode('portal')}
        />
      ) : (
        <>
          {/* Portal Navigation Tabs Bar */}
          <div className="sticky top-16 z-30 bg-[#21120B]/95 backdrop-blur-md border-b border-[#3E2314] shadow-md">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto scrollbar-none py-2.5 gap-2">
              
              <div className="flex items-center gap-1.5 sm:gap-2">
                
                {/* Home Return Button */}
                <button
                  onClick={handleGoHome}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold text-amber-100/80 hover:text-white bg-[#2A180F] hover:bg-[#382014] border border-[#4D2B1B] transition"
                  title="Return to PPstore Home Radar"
                >
                  <Home className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">PPstore Home</span>
                </button>

                {/* Tab 1: Live Radar */}
                <button
                  onClick={() => setActiveTab('radar')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                    activeTab === 'radar'
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-600/25'
                      : 'text-amber-200/70 hover:text-white hover:bg-[#2A180F]'
                  }`}
                >
                  <Radio className="w-4 h-4" />
                  <span>{t.navRadar}</span>
                </button>

                {/* Tab 2: Exotic Shop */}
                <button
                  onClick={() => setActiveTab('shop')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                    activeTab === 'shop'
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-600/25'
                      : 'text-amber-200/70 hover:text-white hover:bg-[#2A180F]'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.navShop}</span>
                </button>

                {/* Tab 3: Pet Passport */}
                <button
                  onClick={() => setActiveTab('passport')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                    activeTab === 'passport'
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-600/25'
                      : 'text-amber-200/70 hover:text-white hover:bg-[#2A180F]'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  <span>{t.navProfile}</span>
                </button>

                {/* Tab 4: AI Emergency Protocol */}
                <button
                  onClick={() => setActiveTab('emergency')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                    activeTab === 'emergency'
                      ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-lg shadow-rose-600/30'
                      : 'text-rose-400 hover:text-rose-200 hover:bg-rose-950/40'
                  }`}
                >
                  <Zap className="w-4 h-4 fill-rose-400" />
                  <span>{t.navEmergency}</span>
                </button>

                {/* Tab 5: Admin Panel */}
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                    activeTab === 'admin'
                      ? 'bg-gradient-to-r from-[#3D2314] to-[#4D2B1B] text-amber-300 border border-amber-600/50 shadow-md'
                      : 'text-amber-200/70 hover:text-white hover:bg-[#2A180F]'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>{t.navAdmin}</span>
                </button>

              </div>

              {/* Quick Telemetry Pill on Navigation */}
              <div className="hidden lg:flex items-center gap-3 text-xs font-mono font-bold text-amber-100 bg-[#1D0F08] px-3 py-1.5 rounded-2xl border border-[#3E2314]">
                <span className="flex items-center gap-1 text-rose-400">
                  <Heart className="w-3.5 h-3.5 fill-rose-400" />
                  {activeDog.telemetry.heartRate} BPM
                </span>
                <span className="text-amber-900">|</span>
                <span className="flex items-center gap-1 text-amber-300">
                  {activeDog.telemetry.respiratoryRate} resp/m
                </span>
              </div>

            </div>
          </div>

          {/* Main View Container */}
          <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 sm:pb-24">
            
            {activeTab === 'radar' && (
              <RadarView
                dog={activeDog}
                currentLang={currentLang}
                onUpdateDog={handleUpdateDog}
                onTriggerEmergency={() => setActiveTab('emergency')}
              />
            )}

            {activeTab === 'shop' && (
              <ExoticShop
                products={products}
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onAddToCart={handleAddToCart}
              />
            )}

            {activeTab === 'passport' && (
              <DogProfileView
                dog={activeDog}
                currentLang={currentLang}
                currentUser={currentUser}
                onLogout={() => {
                  setCurrentUser(null);
                  setViewMode('landing');
                }}
                onUpdateDog={handleUpdateDog}
              />
            )}

            {activeTab === 'emergency' && (
              <AIEmergencyView
                dog={activeDog}
                currentLang={currentLang}
              />
            )}

            {activeTab === 'admin' && (
              <AdminPanel
                products={products}
                currentLang={currentLang}
                onRefreshProducts={fetchProducts}
              />
            )}

          </main>

          {/* Vantage SVG Floating Bottom Navigation Dock */}
          <VantageDock
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onGoHome={handleGoHome}
            currentLang={currentLang}
          />
        </>
      )}

      {/* Cart Slide Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={() => setCartItems([])}
        currentLang={currentLang}
        currentCurrency={currentCurrency}
      />

      {/* Footer */}
      <footer className="border-t border-[#3E2314] bg-[#180E09] py-8 pb-28 text-amber-200/60 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-black text-slate-950 text-xs">
              PP
            </div>
            <span className="font-extrabold text-amber-100 tracking-wider">PPSTORE ECOSYSTEM</span>
            <span className="hidden sm:inline">— Precision Paw Radar & Exotic Pet Marketplace</span>
          </div>
          <p className="text-[11px] font-medium text-amber-200/50 text-center md:text-right">
            Powered by Gemini 2.5 Flash AI Triage Protocol • BLE 5.3 Collar Telemetry
          </p>
        </div>
      </footer>

    </div>
  );
}

