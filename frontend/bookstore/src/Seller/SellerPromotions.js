import React, { useState, useEffect } from 'react';
import { useSellerAuth } from './SellerAuthContext';
import { 
  Sparkles, PlusCircle, Tag, CheckCircle2, 
  Trash2, ToggleLeft, ToggleRight
} from 'lucide-react';

export default function SellerPromotions() {
  const { seller } = useSellerAuth();
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [message, setMessage] = useState('');

  const [newPromo, setNewPromo] = useState({
    title: '',
    subtitle: '',
    badge: 'Publisher Spotlight',
    discount_code: '',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    bg_color: 'from-indigo-950 via-slate-900 to-indigo-900',
    button_text: 'Explore Deals',
    button_link: '/shop'
  });

  const gradientOptions = [
    { label: 'Deep Indigo & Slate', value: 'from-indigo-950 via-slate-900 to-indigo-900' },
    { label: 'Violet Royal & Purple', value: 'from-violet-950 via-purple-900 to-indigo-950' },
    { label: 'Emerald Forest & Teal', value: 'from-teal-950 via-emerald-900 to-slate-900' },
    { label: 'Crimson Amber & Rose', value: 'from-rose-950 via-amber-950 to-slate-900' },
    { label: 'Midnight Obsidian', value: 'from-slate-950 via-slate-900 to-slate-950' },
  ];

  const loadPromotions = async () => {
    if (!seller?.id) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8080/seller/promotions/${seller.id}`);
      if (res.ok) {
        const data = await res.json();
        setPromotions(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Error loading promotions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPromotions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seller?.id]);

  const handleTogglePromo = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/seller/promotions/${id}/toggle`, {
        method: 'PATCH'
      });
      if (res.ok) {
        const data = await res.json();
        setPromotions(prev => prev.map(p => p.id === id ? { ...p, active: data.active } : p));
        setMessage(data.message);
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      console.error("Error toggling promotion:", err);
    }
  };

  const handleDeletePromo = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/seller/promotions/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setPromotions(prev => prev.filter(p => p.id !== id));
        setMessage('Campaign removed successfully.');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      console.error("Error deleting promotion:", err);
    }
  };

  const handleCreatePromo = async (e) => {
    e.preventDefault();
    if (!newPromo.title.trim()) return;

    try {
      const res = await fetch('http://localhost:8080/seller/promotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newPromo,
          seller_id: seller?.id
        })
      });

      if (res.ok) {
        setMessage('Dynamic advertisement launched to customer home page!');
        setShowCreateModal(false);
        setNewPromo({
          title: '',
          subtitle: '',
          badge: 'Publisher Spotlight',
          discount_code: '',
          image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
          bg_color: 'from-indigo-950 via-slate-900 to-indigo-900',
          button_text: 'Explore Deals',
          button_link: '/shop'
        });
        loadPromotions();
        setTimeout(() => setMessage(''), 3500);
      }
    } catch (err) {
      console.error("Error creating promotion:", err);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
            Dynamic Advertisement Campaigns
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Create high-converting hero advertisements displayed live on the customer Home page.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2 self-start sm:self-auto hover:scale-105 active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New Campaign</span>
        </button>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Campaigns Grid */}
      {loading ? (
        <div className="py-20 text-center text-xs text-slate-400 animate-pulse">
          Loading advertisement campaigns...
        </div>
      ) : promotions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {promotions.map((promo) => (
            <div 
              key={promo.id}
              className={`rounded-3xl p-6 sm:p-7 border shadow-lg relative overflow-hidden transition-all bg-gradient-to-br ${promo.bg_color || 'from-indigo-950 via-slate-900 to-indigo-900'} text-white ${
                promo.active ? 'border-amber-400/50 ring-2 ring-amber-400/20' : 'border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between gap-4 relative z-10">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                      {promo.badge || 'Store Event'}
                    </span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      promo.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {promo.active ? '● Live on Home' : '○ Paused'}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-white tracking-tight leading-snug">
                    {promo.title}
                  </h3>

                  <p className="text-xs text-indigo-100 leading-relaxed font-light line-clamp-2">
                    {promo.subtitle}
                  </p>
                </div>

                {promo.image && (
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-18 h-24 object-cover rounded-2xl shadow-xl border-2 border-white/20 shrink-0"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
              </div>

              {/* Coupon & CTA Info */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs relative z-10">
                <div className="flex items-center gap-2">
                  {promo.discount_code ? (
                    <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-xl border border-white/15">
                      <Tag className="w-3.5 h-3.5 text-amber-300" />
                      <span className="font-mono font-bold text-amber-300 text-xs">{promo.discount_code}</span>
                    </div>
                  ) : (
                    <span className="text-indigo-200 text-xs">No code required</span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleTogglePromo(promo.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      promo.active 
                        ? 'bg-amber-400 text-slate-950 hover:bg-amber-300' 
                        : 'bg-emerald-500 text-white hover:bg-emerald-600'
                    }`}
                  >
                    {promo.active ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                    <span>{promo.active ? 'Pause' : 'Activate'}</span>
                  </button>

                  <button
                    onClick={() => handleDeletePromo(promo.id)}
                    className="p-1.5 rounded-xl bg-white/10 hover:bg-rose-600 text-white transition-colors"
                    title="Delete Campaign"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-16 text-center space-y-3 shadow-xs">
          <Sparkles className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No Dynamic Campaigns Created</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Run an exclusive promotional banner on the customer Home page with your own coupon codes.
          </p>
        </div>
      )}

      {/* Create Promotion Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold font-serif text-slate-900">Create Home Dynamic Advertisement</h3>
                <p className="text-xs text-slate-500">This dynamic ad banner will rotate prominently on the customer Home page.</p>
              </div>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePromo} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Campaign Headline / Title *
                </label>
                <input
                  type="text"
                  value={newPromo.title}
                  onChange={(e) => setNewPromo({ ...newPromo, title: e.target.value })}
                  placeholder="e.g. Masterclass in Software Systems & Architecture"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tagline / Subtitle
                </label>
                <textarea
                  rows={2}
                  value={newPromo.subtitle}
                  onChange={(e) => setNewPromo({ ...newPromo, subtitle: e.target.value })}
                  placeholder="e.g. Discover timeless software engineering principles with 25% discount this week."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Campaign Badge Label
                  </label>
                  <input
                    type="text"
                    value={newPromo.badge}
                    onChange={(e) => setNewPromo({ ...newPromo, badge: e.target.value })}
                    placeholder="e.g. Exclusive Deal, Tech Fest, Editor Pick"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Voucher / Promo Code
                  </label>
                  <input
                    type="text"
                    value={newPromo.discount_code}
                    onChange={(e) => setNewPromo({ ...newPromo, discount_code: e.target.value.toUpperCase() })}
                    placeholder="e.g. TECH25, READ20"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 font-mono font-bold focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Button Label Text
                  </label>
                  <input
                    type="text"
                    value={newPromo.button_text}
                    onChange={(e) => setNewPromo({ ...newPromo, button_text: e.target.value })}
                    placeholder="e.g. Explore Offers &rarr;"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Button Link Destination
                  </label>
                  <input
                    type="text"
                    value={newPromo.button_link}
                    onChange={(e) => setNewPromo({ ...newPromo, button_link: e.target.value })}
                    placeholder="e.g. /shop or /shop?category=..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Background Visual Gradient Theme
                </label>
                <select
                  value={newPromo.bg_color}
                  onChange={(e) => setNewPromo({ ...newPromo, bg_color: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                >
                  {gradientOptions.map((g, i) => (
                    <option key={i} value={g.value}>{g.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Featured Book / Ad Image URL
                </label>
                <input
                  type="url"
                  value={newPromo.image}
                  onChange={(e) => setNewPromo({ ...newPromo, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all"
                >
                  Launch Advertisement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
