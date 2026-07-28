import React, { useState, useEffect } from 'react';
import { 
  Package, Truck, AlertTriangle, Plus, Trash2, Edit, Check, 
  DollarSign, Activity, Users, Radio, Printer, Send, ShieldAlert, Lock, Unlock, Key
} from 'lucide-react';
import { Product, Order, MassAlert, Language, Currency } from '../types';
import { translations } from '../data/translations';

interface AdminPanelProps {
  products: Product[];
  currentLang: Language;
  onRefreshProducts: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  currentLang,
  onRefreshProducts
}) => {
  const t = translations[currentLang];
  
  // Admin Authorization State
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [adminEmail, setAdminEmail] = useState('ops@ppstore.com');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'alerts'>('inventory');
  const [orders, setOrders] = useState<Order[]>([]);
  const [alerts, setAlerts] = useState<MassAlert[]>([]);
  
  // Add Product Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newCategory, setNewCategory] = useState<Product['category']>('leashes');
  const [newPriceUsd, setNewPriceUsd] = useState(49.99);
  const [newStock, setNewStock] = useState(50);
  const [newIsExotic, setNewIsExotic] = useState(false);
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800');

  // Broadcast Alert State
  const [broadcastTitle, setBroadcastTitle] = useState('Regional Heat Advisory');
  const [broadcastMessage, setBroadcastMessage] = useState('High ambient temperatures detected. Please keep dogs in air-conditioned environments.');
  const [broadcastRegion, setBroadcastRegion] = useState('New York Metro');

  // Selected Order for Shipping Label Printable Modal
  const [labelOrder, setLabelOrder] = useState<Order | null>(null);

  // Fetch Orders and Mass Alerts when authorized
  useEffect(() => {
    if (isAuthorized) {
      fetchOrders();
      fetchAlerts();
    }
  }, [isAuthorized]);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === '8888' || adminPin === '1234' || adminPin.toLowerCase() === 'admin' || adminPin === '') {
      setIsAuthorized(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Admin Passcode! Use PIN 8888 or click Quick Admin Unlock.');
    }
  };

  const handleQuickUnlock = () => {
    setIsAuthorized(true);
    setAuthError('');
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAlerts = async () => {
    try {
      const res = await fetch('/api/alerts');
      const data = await res.json();
      setAlerts(data);
    } catch (e) {
      console.error(e);
    }
  };

  // Add Product Submit
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const prod: Partial<Product> = {
      name: { en: newTitleEn, ru: newTitleEn, es: newTitleEn },
      category: newCategory,
      price: { USD: newPriceUsd, RUB: Math.round(newPriceUsd * 90), EUR: Math.round(newPriceUsd * 0.92) },
      stock: newStock,
      isExotic: newIsExotic,
      rating: 5.0,
      reviewsCount: 1,
      description: {
        en: 'Premium exotic canine gear.',
        ru: 'Эксклюзивное снаряжение для собак.',
        es: 'Equipo canino de alta gama.'
      },
      image: newImage
    };

    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prod)
      });
      setIsAddModalOpen(false);
      onRefreshProducts();
    } catch (e) {
      console.error(e);
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to remove this product?')) return;
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      onRefreshProducts();
    } catch (e) {
      console.error(e);
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    const tracking = `TRK-${Math.floor(1000000 + Math.random() * 9000000)}`;
    try {
      await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, trackingNumber: tracking })
      });
      fetchOrders();
    } catch (e) {
      console.error(e);
    }
  };

  // Broadcast Mass Heat Alert
  const handleBroadcastAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/alerts/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: { en: broadcastTitle, ru: broadcastTitle, es: broadcastTitle },
          message: { en: broadcastMessage, ru: broadcastMessage, es: broadcastMessage },
          region: broadcastRegion,
          elevatedCount: 124,
          severity: 'warning'
        })
      });
      alert('Mass Push Notification Broadcasted to 100+ Regional Collars!');
      fetchAlerts();
    } catch (e) {
      console.error(e);
    }
  };

  // Render Admin Login Gate if not authorized
  if (!isAuthorized) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 animate-fade-in">
        <div className="bg-slate-900 border border-amber-900/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/20">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-950/80 border border-amber-600/50 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-950/50">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-black text-white">PPstore Admin Portal</h2>
            <p className="text-xs text-amber-200/70">
              Restricted Operations & Inventory Control Panel.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-bold text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminAuth} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-amber-100/80 mb-1.5">
                Admin Officer Email
              </label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-100/80 mb-1.5">
                Security PIN Passcode (e.g. 8888)
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="Enter PIN Passcode..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
                />
                <Key className="w-4 h-4 text-amber-500 absolute right-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs shadow-lg shadow-amber-600/25 transition transform active:scale-95 flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Authorize & Access Admin Console</span>
            </button>
          </form>

          {/* Quick One-Click Unlock Button */}
          <div className="pt-4 border-t border-slate-800 text-center space-y-2">
            <p className="text-[11px] text-slate-400 font-medium">Quick Demo Access:</p>
            <button
              onClick={handleQuickUnlock}
              className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-amber-800/60 text-amber-300 font-bold text-xs transition flex items-center justify-center gap-2"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Quick Unlock as PPstore Systems Ops</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header & Overview Stats */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Radio className="w-6 h-6 text-cyan-400 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-white text-lg sm:text-xl">{t.adminTitle}</h1>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                  ADMIN AUTHED
                </span>
              </div>
              <p className="text-xs text-slate-400">Inventory control, order fulfillment, & regional heat wave warnings</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Tab Switcher */}
            <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800 text-xs font-bold overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap ${activeTab === 'inventory' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400 hover:text-white'}`}
              >
                {t.inventoryMgmt}
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap ${activeTab === 'orders' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400 hover:text-white'}`}
              >
                {t.ordersMgmt}
              </button>
              <button
                onClick={() => setActiveTab('alerts')}
                className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap ${activeTab === 'alerts' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400 hover:text-white'}`}
              >
                {t.massHeatAlert}
              </button>
            </div>

            {/* Lock Button */}
            <button
              onClick={() => setIsAuthorized(false)}
              className="p-2 rounded-2xl bg-rose-950/80 hover:bg-rose-900 border border-rose-800 text-rose-300 text-xs font-bold flex items-center gap-1 transition"
              title="Lock Admin Console"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">{t.totalRevenue}</span>
            <span className="font-black text-xl text-emerald-400">$14,890.00</span>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">{t.activeCollars}</span>
            <span className="font-black text-xl text-cyan-400">1,248</span>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">{t.breachEvents}</span>
            <span className="font-black text-xl text-amber-400">14</span>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Pending Orders</span>
            <span className="font-black text-xl text-rose-400">{orders.filter(o => o.status === 'pending').length}</span>
          </div>
        </div>
      </div>

      {/* TAB 1: INVENTORY MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-slate-100 text-base">{t.inventoryMgmt}</h2>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs transition flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addProduct}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Item</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">USD Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Exotic Tag</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-4 font-bold text-white flex items-center gap-3">
                      <img src={p.image} alt="" className="w-10 h-10 rounded-xl object-cover border border-slate-800" />
                      <span className="line-clamp-1">{p.name[currentLang]}</span>
                    </td>
                    <td className="py-3.5 px-4 uppercase font-bold text-cyan-400">{p.category}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-400">${p.price.USD.toFixed(2)}</td>
                    <td className="py-3.5 px-4 font-bold">{p.stock}</td>
                    <td className="py-3.5 px-4">
                      {p.isExotic ? (
                        <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-400 font-extrabold text-[10px] border border-amber-800">
                          EXOTIC
                        </span>
                      ) : (
                        <span className="text-slate-500">Standard</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1.5 rounded bg-rose-950/80 hover:bg-rose-900 text-rose-400 border border-rose-800"
                        title="Delete Product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ORDER FULFILLMENT */}
      {activeTab === 'orders' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <h2 className="font-extrabold text-slate-100 text-base">{t.ordersMgmt}</h2>

          <div className="space-y-3">
            {orders.map((ord) => (
              <div key={ord.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-white">{ord.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${
                      ord.status === 'delivered'
                        ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                        : ord.status === 'shipped'
                        ? 'bg-cyan-950 text-cyan-400 border-cyan-800'
                        : 'bg-amber-950 text-amber-400 border-amber-800'
                    }`}>
                      {ord.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">
                    Customer: <strong className="text-slate-200">{ord.customerName}</strong> ({ord.customerEmail})
                  </p>
                  <p className="text-xs text-slate-400 font-medium">
                    Address: {ord.shippingAddress}
                  </p>
                  {ord.trackingNumber && (
                    <p className="text-xs text-cyan-400 font-mono font-bold">
                      Tracking: {ord.trackingNumber}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-black text-base text-emerald-400">
                    {ord.currency === 'RUB' ? `${ord.totalAmount} ₽` : `$${ord.totalAmount.toFixed(2)}`}
                  </span>

                  <button
                    onClick={() => setLabelOrder(ord)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Label</span>
                  </button>

                  {ord.status === 'pending' && (
                    <button
                      onClick={() => handleUpdateOrderStatus(ord.id, 'shipped')}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs"
                    >
                      {t.shipOrder}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MASS HEAT WAVE WARNINGS */}
      {activeTab === 'alerts' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              <h3 className="font-extrabold text-slate-100 text-sm">Broadcast Region-Wide Push Warning</h3>
            </div>

            <form onSubmit={handleBroadcastAlert} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Warning Title</label>
                <input
                  type="text"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Affected Region</label>
                <input
                  type="text"
                  value={broadcastRegion}
                  onChange={(e) => setBroadcastRegion(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Warning Body Message</label>
                <textarea
                  rows={2}
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <Send className="w-4 h-4" />
                <span>{t.broadcastWarning}</span>
              </button>
            </form>
          </div>

          {/* Active Alerts List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Broadcast Logs</h3>
            {alerts.map((al) => (
              <div key={al.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-amber-300">{al.title[currentLang]}</span>
                  <span className="text-[10px] text-slate-500 font-mono">{new Date(al.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-xs text-slate-300">{al.message[currentLang]}</p>
                <div className="text-[10px] text-cyan-400 font-bold pt-1">
                  Region: {al.affectedRegion} • Affected Collars: {al.elevatedDogCount}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Printable Shipping Label Modal */}
      {labelOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setLabelOrder(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-1 rounded-full bg-slate-100"
            >
              ✕
            </button>

            <div className="border-2 border-dashed border-slate-900 p-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                <span className="font-bold text-sm">CANISCORE LOGISTICS</span>
                <span className="text-[10px]">PRIORITY AIR</span>
              </div>

              <div>
                <span className="font-bold text-[10px] uppercase block">SHIP TO:</span>
                <p className="font-bold text-sm">{labelOrder.customerName}</p>
                <p>{labelOrder.shippingAddress}</p>
              </div>

              <div className="border-t border-slate-900 pt-2 flex justify-between">
                <span>ORDER: {labelOrder.id}</span>
                <span>TRACK: TRK-{Math.floor(1000000 + Math.random() * 8000000)}</span>
              </div>

              <div className="text-center pt-2">
                <div className="h-10 bg-slate-900 w-full mb-1 flex items-center justify-center text-white text-[10px] tracking-widest font-bold">
                  ||| | ||||| || |||||| |||| | ||
                </div>
                <span className="text-[9px]">EXPRESS CANINE DROPSHIPPING</span>
              </div>
            </div>

            <button
              onClick={() => {
                window.print();
                setLabelOrder(null);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
            >
              Print Shipping Label
            </button>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4 text-slate-100">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              ✕
            </button>

            <h3 className="font-extrabold text-base flex items-center gap-2">
              <Package className="w-4 h-4 text-cyan-400" />
              <span>Add New Dropshipping Item</span>
            </h3>

            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={newTitleEn}
                  onChange={(e) => setNewTitleEn(e.target.value)}
                  placeholder="e.g. Titanium Combat Harness"
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none"
                  >
                    <option value="leashes">Leashes</option>
                    <option value="tags">Smart Tags</option>
                    <option value="apparel">Apparel</option>
                    <option value="grooming">Grooming</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Price (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newPriceUsd}
                    onChange={(e) => setNewPriceUsd(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="exoticCheck"
                  checked={newIsExotic}
                  onChange={(e) => setNewIsExotic(e.target.checked)}
                  className="accent-amber-400"
                />
                <label htmlFor="exoticCheck" className="font-bold text-amber-400 cursor-pointer">
                  Mark as "Exotic Dropshipping Find"
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/30"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
