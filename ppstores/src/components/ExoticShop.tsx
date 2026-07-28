import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Filter, Search, Star, Eye, Check, ShieldCheck, Tag } from 'lucide-react';
import { Product, Language, Currency } from '../types';
import { translations } from '../data/translations';

interface ExoticShopProps {
  products: Product[];
  currentLang: Language;
  currentCurrency: Currency;
  onAddToCart: (product: Product) => void;
}

export const ExoticShop: React.FC<ExoticShopProps> = ({
  products,
  currentLang,
  currentCurrency,
  onAddToCart
}) => {
  const t = translations[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [exoticOnly, setExoticOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Currency helper symbol and price getter
  const formatPrice = (priceObj: Product['price']) => {
    const amount = priceObj[currentCurrency];
    if (currentCurrency === 'USD') return `$${amount.toFixed(2)}`;
    if (currentCurrency === 'EUR') return `€${amount.toFixed(2)}`;
    if (currentCurrency === 'RUB') return `${amount.toLocaleString()} ₽`;
    return `$${amount.toFixed(2)}`;
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    if (exoticOnly && !p.isExotic) return false;
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const name = p.name[currentLang].toLowerCase();
      const desc = p.description[currentLang].toLowerCase();
      return name.includes(q) || desc.includes(q);
    }
    return true;
  });

  const handleAddWithFeedback = (p: Product) => {
    onAddToCart(p);
    setAddedIds((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [p.id]: false }));
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Banner / Header */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#2A170E] via-[#331C11] to-[#21120B] border border-[#4A2B1B] p-5 sm:p-8 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D2214] border border-amber-800/60 text-amber-300 text-xs font-extrabold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>Dropshipping & Hardware Marketplace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-50 tracking-tight">
            {t.shopTitle}
          </h1>
          <p className="text-amber-100/80 text-xs md:text-sm mt-2 font-medium leading-relaxed">
            Exotic tactical gear, titanium-core leashes, handcrafted 925 sterling silver ID tags, and proprietary BLE smart collar hardware.
          </p>
        </div>
      </div>

      {/* Controls: Search, Category Tabs, Exotic Filter */}
      <div className="bg-[#21120B]/90 border border-[#3E2314] rounded-3xl p-3.5 sm:p-4 shadow-xl backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-amber-300/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search gear, tags, apparel..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#180E09] border border-[#3E2314] rounded-2xl text-xs font-semibold text-amber-100 placeholder-amber-400/50 focus:outline-none focus:border-amber-500 transition"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none w-full md:w-auto">
          {[
            { id: 'all', label: t.allCategories },
            { id: 'leashes', label: t.catLeashes },
            { id: 'tags', label: t.catTags },
            { id: 'apparel', label: t.catApparel },
            { id: 'grooming', label: t.catGrooming }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-black'
                  : 'bg-[#2A180F] text-amber-100/80 hover:bg-[#382014] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Exotic Finds Filter Toggle */}
        <button
          onClick={() => setExoticOnly(!exoticOnly)}
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold border transition ${
            exoticOnly
              ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30'
              : 'bg-[#180E09] text-amber-100/80 border-[#3E2314] hover:border-amber-600'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${exoticOnly ? 'fill-slate-950 text-slate-950' : 'text-amber-400'}`} />
          <span>{t.exoticFilter}</span>
        </button>

      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((p) => {
          const isAdded = addedIds[p.id];

          return (
            <div
              key={p.id}
              className="group bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-cyan-950/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative aspect-square overflow-hidden bg-slate-950">
                  <img
                    src={p.image}
                    alt={p.name[currentLang]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Exotic Badge */}
                  {p.isExotic && (
                    <span className="absolute top-3 left-3 bg-amber-500/90 text-slate-950 font-black text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow border border-amber-300 backdrop-blur flex items-center gap-1">
                      <Sparkles className="w-3 h-3 fill-slate-950" />
                      EXOTIC
                    </span>
                  )}

                  {/* Optional Custom Badge */}
                  {p.badge && (
                    <span className="absolute top-3 right-3 bg-slate-900/90 border border-slate-700 text-cyan-400 font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow backdrop-blur">
                      {p.badge}
                    </span>
                  )}

                  {/* Quick View Button on Hover */}
                  <button
                    onClick={() => setQuickViewProduct(p)}
                    className="absolute bottom-3 right-3 bg-slate-900/90 hover:bg-slate-800 text-slate-200 p-2 rounded-xl border border-slate-700 opacity-0 group-hover:opacity-100 transition shadow-lg backdrop-blur"
                    title={t.quickView}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Info Container */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                    <span className="uppercase font-bold tracking-wider text-cyan-400">{p.category}</span>
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-extrabold text-slate-200">{p.rating}</span>
                      <span className="text-[10px] text-slate-500">({p.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="font-extrabold text-slate-100 text-sm line-clamp-1 group-hover:text-cyan-300 transition">
                    {p.name[currentLang]}
                  </h3>

                  <p className="text-slate-400 text-xs line-clamp-2 font-medium">
                    {p.description[currentLang]}
                  </p>
                </div>
              </div>

              {/* Price & Action */}
              <div className="p-5 pt-0 flex items-center justify-between gap-2 border-t border-slate-800/60 mt-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">Price</span>
                  <span className="font-black text-lg text-emerald-400 tracking-tight">
                    {formatPrice(p.price)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddWithFeedback(p)}
                  disabled={p.stock === 0}
                  className={`px-3.5 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center gap-1.5 shadow-lg ${
                    p.stock === 0
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : isAdded
                      ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/30'
                      : 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-cyan-500/20'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{p.stock === 0 ? t.outOfStock : t.addToCart}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              ✕
            </button>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name[currentLang]}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-[10px] font-extrabold uppercase border border-cyan-800">
                  {quickViewProduct.category}
                </span>
                {quickViewProduct.isExotic && (
                  <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-400 text-[10px] font-extrabold uppercase border border-amber-800">
                    EXOTIC DROP
                  </span>
                )}
              </div>
              <h2 className="font-extrabold text-slate-100 text-lg">
                {quickViewProduct.name[currentLang]}
              </h2>
              <p className="text-slate-300 text-xs font-medium mt-2 leading-relaxed">
                {quickViewProduct.description[currentLang]}
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Express Dropshipping Fulfillment</span>
              </span>
              <span className="text-slate-400">Stock: <strong className="text-white">{quickViewProduct.stock}</strong></span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xl font-black text-emerald-400">
                {formatPrice(quickViewProduct.price)}
              </span>
              <button
                onClick={() => {
                  handleAddWithFeedback(quickViewProduct);
                  setQuickViewProduct(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-cyan-500/30 flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.addToCart}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
