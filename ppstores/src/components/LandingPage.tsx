import React, { useState } from 'react';
import { 
  ShieldCheck, Radio, ShoppingBag, Zap, Heart, Sparkles, 
  ArrowRight, Lock, User as UserIcon, Mail, CheckCircle2, 
  Activity, Globe, ChevronRight, Award, Flame, Eye, Compass, Star
} from 'lucide-react';
import { Language, User } from '../types';
import { translations } from '../data/translations';

interface LandingPageProps {
  currentLang: Language;
  onLogin: (user: User) => void;
  onEnterPortal: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  currentLang,
  onLogin,
  onEnterPortal
}) => {
  const t = translations[currentLang];
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [petName, setPetName] = useState('');

  const handleDemoOwnerLogin = () => {
    const demoUser: User = {
      id: 'usr_owner_1',
      name: 'Alex Vance',
      email: 'alex.vance@caniscore.io',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role: 'owner',
      petName: 'Thor (Doberman)',
      joinedDate: '2025-01-15'
    };
    onLogin(demoUser);
    onEnterPortal();
  };

  const handleDemoAdminLogin = () => {
    const adminUser: User = {
      id: 'usr_admin_1',
      name: 'PPstore Admin Operations',
      email: 'ops@ppstore.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      role: 'admin',
      petName: 'Fleet Command',
      joinedDate: '2024-11-01'
    };
    onLogin(adminUser);
    onEnterPortal();
  };

  const handleSubmitAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: name || (email.split('@')[0] || 'Pet Owner'),
      email: email || 'owner@ppstore.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      role: 'owner',
      petName: petName || 'My Dog',
      joinedDate: new Date().toISOString().split('T')[0]
    };
    onLogin(newUser);
    onEnterPortal();
  };

  return (
    <div className="min-h-screen bg-[#180E09] text-amber-50 font-sans selection:bg-amber-400 selection:text-black">
      
      {/* Hero Visual Background with Milk Beach Sand & Wooden Warm Gradients */}
      <div className="relative overflow-hidden border-b border-[#3D2517] bg-gradient-to-b from-[#1E110A] via-[#24140C] to-[#180E09]">
        
        {/* Glowing Beach & Sand Orbs */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-20 relative z-10">
          
          {/* Top Brand Header Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 sm:mb-16 pb-6 border-b border-[#3D2517]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-600 via-orange-500 to-amber-300 p-0.5 shadow-lg shadow-amber-900/30">
                <div className="w-full h-full bg-[#2A170E] rounded-[14px] flex items-center justify-center font-black text-transparent bg-clip-text bg-gradient-to-tr from-amber-300 to-orange-400 text-xl tracking-tighter">
                  PP
                </div>
              </div>
              <div>
                <h1 className="text-xl font-black text-amber-50 tracking-wider flex items-center gap-2">
                  PP<span className="text-amber-400 font-semibold">store</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-[#3D2314] text-amber-300 border border-amber-800/60">
                    Precision Pet
                  </span>
                </h1>
                <p className="text-xs text-amber-200/70">{t.tagline}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              <button
                onClick={() => {
                  setAuthMode('login');
                  setIsAuthModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-amber-100 hover:text-white bg-[#2A180F] border border-[#4A2B1A] hover:border-amber-600 transition"
              >
                {t.loginButton}
              </button>
              <button
                onClick={onEnterPortal}
                className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-amber-600/30 flex items-center gap-2 transition transform active:scale-95"
              >
                <span>{t.enterPortal}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hero Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2B180E] border border-amber-800/60 text-amber-300 text-xs font-bold shadow-inner">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                <span>{t.heroBadge}</span>
              </div>

              <h2 className="text-3xl sm:text-5xl xl:text-6xl font-black tracking-tight text-amber-50 leading-tight">
                PPstore <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">
                  {t.heroTitle}
                </span>
              </h2>

              <p className="text-sm sm:text-base lg:text-lg text-amber-100/80 leading-relaxed max-w-2xl font-normal">
                {t.heroSubtitle}
              </p>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <button
                  onClick={onEnterPortal}
                  className="px-8 py-4 rounded-2xl text-sm font-black bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 shadow-xl shadow-amber-600/30 hover:shadow-amber-500/50 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Radio className="w-5 h-5 text-slate-950 animate-pulse" />
                  <span>{t.enterPortal}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={handleDemoOwnerLogin}
                  className="px-6 py-4 rounded-2xl text-sm font-bold bg-[#2A180F] hover:bg-[#382014] border border-[#4D2D1B] hover:border-amber-500/60 text-amber-100 hover:text-white flex items-center justify-center gap-2 transition"
                >
                  <UserIcon className="w-4 h-4 text-amber-400" />
                  <span>{t.demoOwner}</span>
                </button>
              </div>

              {/* Key Trust Metrics Pill */}
              <div className="pt-8 border-t border-[#3D2517] grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-[#26150C]/90 p-3 sm:p-4 rounded-2xl border border-[#432616]">
                  <p className="text-lg sm:text-xl font-black text-amber-400">10,000+</p>
                  <p className="text-[11px] font-semibold text-amber-200/60">{t.statsPets}</p>
                </div>
                <div className="bg-[#26150C]/90 p-3 sm:p-4 rounded-2xl border border-[#432616]">
                  <p className="text-lg sm:text-xl font-black text-orange-400">0.5m</p>
                  <p className="text-[11px] font-semibold text-amber-200/60">{t.statsAccuracy}</p>
                </div>
                <div className="bg-[#26150C]/90 p-3 sm:p-4 rounded-2xl border border-[#432616]">
                  <p className="text-lg sm:text-xl font-black text-emerald-400">99.9%</p>
                  <p className="text-[11px] font-semibold text-amber-200/60">{t.statsUptime}</p>
                </div>
                <div className="bg-[#26150C]/90 p-3 sm:p-4 rounded-2xl border border-[#432616]">
                  <p className="text-lg sm:text-xl font-black text-rose-400">Gemini 2.5</p>
                  <p className="text-[11px] font-semibold text-amber-200/60">{t.statsVetSupport}</p>
                </div>
              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden border border-[#4A2A1A] bg-[#22130A] p-3 shadow-2xl shadow-black/80 group">
                
                {/* Background Image */}
                <div className="relative h-[340px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#150A05]">
                  <img
                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80"
                    alt="PPstore Precision Dog Collar & Radar"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150A05] via-[#150A05]/40 to-transparent" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#1D0F08]/90 backdrop-blur-md border border-amber-500/50 text-amber-300 text-xs font-mono font-bold">
                      <Radio className="w-3.5 h-3.5 text-amber-400 animate-ping" style={{ animationDuration: '3s' }} />
                      BLE 5.3 RADAR ACTIVE
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-rose-950/90 backdrop-blur-md border border-rose-500/50 text-rose-300 text-xs font-bold">
                      <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                      82 BPM
                    </span>
                  </div>

                  {/* Bottom Telemetry Card Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#25150C]/90 backdrop-blur-md p-4 rounded-2xl border border-[#4D2C1B] space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-black text-amber-50 flex items-center gap-2">
                          <span>THOR</span>
                          <span className="text-[10px] text-amber-300 bg-amber-950/90 px-2 py-0.5 rounded-full border border-amber-700">
                            Doberman Pinscher
                          </span>
                        </h4>
                        <p className="text-xs text-amber-200/60">Geo-Fence: Safe Zone (18.4m)</p>
                      </div>
                      <div className="text-right font-mono">
                        <p className="text-xs font-extrabold text-emerald-400">STRESS: 12%</p>
                        <p className="text-[10px] text-amber-300/80">Chill Mood</p>
                      </div>
                    </div>

                    {/* Waveform Bar */}
                    <div className="h-2 bg-[#120804] rounded-full overflow-hidden flex items-center gap-0.5 px-1 border border-[#3D2214]">
                      <div className="h-full bg-amber-400 w-1/4 animate-pulse" />
                      <div className="h-full bg-orange-500 w-2/4" />
                      <div className="h-full bg-emerald-400 w-1/4" />
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Core Ecosystem Pillars Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="text-xs font-black uppercase tracking-widest text-cyan-400">
            PPSTORE ARCHITECTURE
          </p>
          <h3 className="text-3xl sm:text-4xl font-black text-white">
            Designed Exclusively For Precision Pet Protection
          </h3>
          <p className="text-sm text-slate-400">
            Every module of PPstore is engineered to keep your dog safe, stylish, and connected to emergency care 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Pillar 1 */}
          <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800 hover:border-cyan-500/50 transition group space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-950 border border-cyan-800/80 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition">
              <Radio className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">BLE 5.3 Live Radar</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-time bearing compass, distance estimation, signal strength telemetry, and dynamic geofence breach simulation.
            </p>
            <div className="pt-2 text-xs font-bold text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>Explore Radar</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition group space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950 border border-indigo-800/80 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Exotic Pet Shop</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Aerospace aluminum tactical leashes, 925 sterling silver smart tags, cashmere sweaters, and grooming supplies.
            </p>
            <div className="pt-2 text-xs font-bold text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>View Products</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800 hover:border-rose-500/50 transition group space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-950 border border-rose-800/80 flex items-center justify-center text-rose-400 group-hover:scale-110 transition">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Gemini AI Vet Triage</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automated distress evaluation from collar telemetry, heatstroke alert protocols, and 24/7 clinic locator.
            </p>
            <div className="pt-2 text-xs font-bold text-rose-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>AI Vet Consultation</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition group space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-800/80 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Pet Health Passport</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vaccination records, target heart rate baseline, HRV waveforms, microchip details, and 7-day health trends.
            </p>
            <div className="pt-2 text-xs font-bold text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>Health Logs</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>

      </section>

      {/* Featured Pet Gear Showcase */}
      <section className="py-16 bg-slate-900/30 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase text-rose-400 tracking-wider">PPSTORE EXOTIC LINE</p>
              <h3 className="text-2xl sm:text-3xl font-black text-white">Top Rated High-Tech Pet Gear</h3>
            </div>
            <button
              onClick={onEnterPortal}
              className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>Explore Marketplace</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Showcase Item 1 */}
            <div className="bg-slate-900 p-4 rounded-3xl border border-slate-800 space-y-3">
              <div className="h-48 rounded-2xl overflow-hidden bg-slate-950 relative">
                <img
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=600&q=80"
                  alt="Tactile Collar"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-cyan-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                  Hardware Included
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-white text-sm">CanisCore Pro BLE Collar</h5>
                  <span className="font-mono font-black text-cyan-400 text-sm">$189.00</span>
                </div>
                <p className="text-xs text-slate-400">Integrated heart-rate sensors, ECG HRV telemetry & 30-day battery.</p>
              </div>
            </div>

            {/* Showcase Item 2 */}
            <div className="bg-slate-900 p-4 rounded-3xl border border-slate-800 space-y-3">
              <div className="h-48 rounded-2xl overflow-hidden bg-slate-950 relative">
                <img
                  src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
                  alt="Smart Tag"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-indigo-500 text-white font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                  Sterling Silver
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-white text-sm">925 Silver Smart QR Tag</h5>
                  <span className="font-mono font-black text-cyan-400 text-sm">$89.00</span>
                </div>
                <p className="text-xs text-slate-400">Scannable QR profile, laser-engraved microchip ID, zero battery required.</p>
              </div>
            </div>

            {/* Showcase Item 3 */}
            <div className="bg-slate-900 p-4 rounded-3xl border border-slate-800 space-y-3">
              <div className="h-48 rounded-2xl overflow-hidden bg-slate-950 relative">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80"
                  alt="Pet Apparel"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-rose-500 text-white font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                  Cashmere Blend
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-white text-sm">Thermal Luxury Canine Sweater</h5>
                  <span className="font-mono font-black text-cyan-400 text-sm">$115.00</span>
                </div>
                <p className="text-xs text-slate-400">Weatherproof Italian wool blend with reflector trim for night walks.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <p className="text-xs font-black uppercase tracking-widest text-indigo-400">PET OWNER REVIEWS</p>
          <h3 className="text-3xl font-black text-white">Trusted by 10,000+ Dog Owners Worldwide</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "The BLE radar saved my Doberman when he bolted near the park boundary. The geofence breach alert triggered instantly on my phone."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Alex Vance"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <h6 className="text-xs font-bold text-white">Alex Vance</h6>
                <p className="text-[10px] text-slate-400">Owner of Thor (Doberman)</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "The Gemini AI vet triage evaluated Luna's respiratory spike during summer heat and directed us to an open 24/7 clinic right away."
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                alt="Elena Rostova"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <h6 className="text-xs font-bold text-white">Elena Rostova</h6>
                <p className="text-[10px] text-slate-400">Owner of Luna (Golden Retriever)</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              "PPstore's exotic tactical leashes are built like tank hardware. Worth every penny for large, strong working dogs!"
            </p>
            <div className="flex items-center gap-3 pt-2">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="Marcus Sterling"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <h6 className="text-xs font-bold text-white">Marcus Sterling</h6>
                <p className="text-[10px] text-slate-400">K9 Handler & Pet Advocate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800/80"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-black text-cyan-400 text-lg">
                  PP
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-white">{t.loginTitle}</h3>
                <p className="text-xs text-slate-400">{t.loginDesc}</p>
              </div>
            </div>

            {/* Quick Demo Options Box */}
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-400">
                Quick One-Click Demo Sign-In
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={handleDemoOwnerLogin}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500 text-left transition"
                >
                  <p className="text-xs font-bold text-white">Pet Owner Login</p>
                  <p className="text-[10px] text-slate-400">Alex Vance & Thor</p>
                </button>
                <button
                  onClick={handleDemoAdminLogin}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-indigo-500 text-left transition"
                >
                  <p className="text-xs font-bold text-white">Admin Operations</p>
                  <p className="text-[10px] text-slate-400">PPstore Global Ops</p>
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="flex border-b border-slate-800">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-bold border-b-2 transition ${
                  authMode === 'login'
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.signInAction}
              </button>
              <button
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-2 text-xs font-bold border-b-2 transition ${
                  authMode === 'signup'
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.signUpAction}
              </button>
            </div>

            <form onSubmit={handleSubmitAuth} className="space-y-4">
              {authMode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Vance"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">{t.petNameLabel}</label>
                    <input
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder="Thor (Doberman Pinscher)"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{t.emailLabel}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@ppstore.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{t.passwordLabel}</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-cyan-500/25 transition"
              >
                {authMode === 'login' ? t.signInAction : t.signUpAction}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
