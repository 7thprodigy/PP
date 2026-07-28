import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Plus, Minus, Tag, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Language, Currency, Order } from '../types';
import { translations } from '../data/translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onClearCart: () => void;
  currentLang: Language;
  currentCurrency: Currency;
  onOrderPlaced?: (order: Order) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
  currentLang,
  currentCurrency,
  onOrderPlaced
}) => {
  const t = translations[currentLang];
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<Order | null>(null);

  // Form states
  const [customerName, setCustomerName] = useState('John Doe');
  const [customerEmail, setCustomerEmail] = useState('john.doe@example.com');
  const [shippingAddress, setShippingAddress] = useState('742 Evergreen Terrace, New York, NY 10001');

  if (!isOpen) return null;

  // Calculate Subtotal
  const rawSubtotal = cartItems.reduce((acc, item) => {
    const unitPrice = item.product.price[currentCurrency];
    return acc + unitPrice * item.quantity;
  }, 0);

  const discountAmount = (rawSubtotal * discountPercent) / 100;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  const formatAmount = (val: number) => {
    if (currentCurrency === 'USD') return `$${val.toFixed(2)}`;
    if (currentCurrency === 'EUR') return `€${val.toFixed(2)}`;
    if (currentCurrency === 'RUB') return `${val.toLocaleString()} ₽`;
    return `$${val.toFixed(2)}`;
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'CANIS10') {
      setDiscountPercent(10);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try "CANIS10" for 10% off.');
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newOrder: Partial<Order> = {
      customerName,
      customerEmail,
      items: cartItems.map((item) => ({
        productId: item.product.id,
        productName: item.product.name[currentLang],
        quantity: item.quantity,
        pricePaid: item.product.price[currentCurrency]
      })),
      currency: currentCurrency,
      totalAmount: finalTotal,
      shippingAddress
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
      });
      const data = await res.json();
      setIsSubmitting(false);
      setOrderConfirmed(data);
      onClearCart();
      if (onOrderPlaced) onOrderPlaced(data);

      // Trigger Confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Order creation error:', err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-md flex justify-end">
      
      {/* Slide Drawer Panel */}
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col justify-between h-full shadow-2xl relative animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-cyan-400" />
            <h2 className="font-extrabold text-base tracking-wide">{t.cartTitle}</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-bold">
              {cartItems.reduce((a, b) => a + b.quantity, 0)} items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Cart Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-700 mx-auto" />
              <p className="text-slate-400 font-semibold text-sm">Your cart is empty.</p>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-extrabold text-xs"
              >
                Explore Exotic Gear
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name[currentLang]}
                  className="w-16 h-16 rounded-xl object-cover bg-slate-900 border border-slate-800"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="font-extrabold text-xs text-slate-100 truncate">
                    {item.product.name[currentLang]}
                  </h4>
                  <span className="text-xs font-bold text-emerald-400 block mt-0.5">
                    {formatAmount(item.product.price[currentCurrency])}
                  </span>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-extrabold text-slate-200 px-1">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onUpdateQuantity(item.product.id, 0)}
                  className="text-slate-500 hover:text-rose-400 p-1"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer / Promo / Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-slate-800 bg-slate-950/80 space-y-3">
            
            {/* Promo Code Input */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo Code (e.g. CANIS10)"
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-200 placeholder-slate-500 uppercase focus:outline-none focus:border-cyan-500"
                />
              </div>
              <button
                onClick={handleApplyPromo}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xs rounded-xl"
              >
                Apply
              </button>
            </div>

            {promoApplied && (
              <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>10% Discount Code Applied!</span>
              </div>
            )}

            {/* Calculations */}
            <div className="space-y-1 pt-2 border-t border-slate-800 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>{t.subtotal}</span>
                <span className="font-bold text-slate-200">{formatAmount(rawSubtotal)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-{formatAmount(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-white pt-1">
                <span>Total</span>
                <span className="text-emerald-400">{formatAmount(finalTotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => setIsCheckoutModalOpen(true)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/20 transition flex items-center justify-center gap-2"
            >
              <span>{t.checkout}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>

      {/* CHECKOUT MODAL */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-4 text-slate-100">
            <button
              onClick={() => setIsCheckoutModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full bg-slate-800"
            >
              ✕
            </button>

            {orderConfirmed ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-extrabold text-xl text-white">{t.checkoutSuccess}</h3>
                <p className="text-xs text-slate-300">
                  Order ID: <strong className="text-cyan-400">{orderConfirmed.id}</strong>
                </p>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left text-xs space-y-1">
                  <div>Customer: <strong>{orderConfirmed.customerName}</strong></div>
                  <div>Total Paid: <strong className="text-emerald-400">{formatAmount(orderConfirmed.totalAmount)}</strong></div>
                  <div>Shipping Address: <strong>{orderConfirmed.shippingAddress}</strong></div>
                </div>
                <button
                  onClick={() => {
                    setIsCheckoutModalOpen(false);
                    setOrderConfirmed(null);
                    onClose();
                  }}
                  className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-extrabold text-xs"
                >
                  Return to Ecosystem
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-extrabold text-base">Express Dropshipping Checkout</h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Shipping Address</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 font-semibold focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold">Total Due</span>
                  <span className="font-black text-lg text-emerald-400">{formatAmount(finalTotal)}</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition shadow-lg shadow-emerald-500/20"
                >
                  {isSubmitting ? 'Processing Payment...' : `Pay ${formatAmount(finalTotal)} & Confirm`}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
