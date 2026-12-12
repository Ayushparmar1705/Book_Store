import React, { useEffect, useState } from 'react';
import { 
  Sparkles, Plus, Trash2, Eye, EyeOff, CheckCircle2 
} from 'lucide-react';
import Loading from '../User/Component/Loading';

export default function ManagePromotions() {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    badge: 'Limited Time Offer',
    discount_code: 'READ20',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    bg_color: 'from-indigo-950 via-indigo-900 to-slate-900',
    button_text: 'Explore Deals',
    button_link: '/shop',
    active: 1,
  });

  const fetchPromotions = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8080/admin/promotions');
      if (res.ok) {
        const data = await res.json();
        setPromotions(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Error fetching promotions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromotions();
  }, []);

  const handleToggleActive = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/admin/promotions/${id}/toggle`, {
        method: 'PATCH',
      });
      if (res.ok) {
        setPromotions(
          promotions.map((p) => (p.id === id ? { ...p, active: p.active === 1 ? 0 : 1 } : p))
        );
      }
    } catch (e) {
      console.error('Toggle error:', e);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this promotional banner?')) return;
    try {
      const res = await fetch(`http://localhost:8080/admin/promotions/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPromotions(promotions.filter((p) => p.id !== id));
      }
    } catch (e) {
      console.error('Delete promo error:', e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');
    setSaving(true);

    try {
      const res = await fetch('http://localhost:8080/admin/promotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setMsg('Promotional banner published! It is now live on the customer homepage.');
        setModalOpen(false);
        setFormData({
          title: '',
          subtitle: '',
          badge: 'Limited Time Offer',
          discount_code: 'READ20',
          image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
          bg_color: 'from-indigo-950 via-indigo-900 to-slate-900',
          button_text: 'Explore Deals',
          button_link: '/shop',
          active: 1,
        });
        fetchPromotions();
      } else {
        setError(data.message || 'Error creating promotion');
      }
    } catch (err) {
      setError('Connection error with server');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Store Owner · Dynamic Homepage Content</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 tracking-tight">
              Promotional Banners & Campaigns
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Create and manage dynamic offers that display prominently on the customer's home page in real-time.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 shadow-xs w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Banner</span>
          </button>
        </div>

        {msg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{msg}</span>
          </div>
        )}

        {/* Existing Promotions Grid */}
        {loading ? (
          <div className="py-20"><Loading /></div>
        ) : promotions.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {promotions.map((promo) => (
              <div
                key={promo.id}
                className={`bg-white rounded-3xl p-6 border transition-all ${
                  promo.active === 1 
                    ? 'border-indigo-200 shadow-sm' 
                    : 'border-slate-200 opacity-60 bg-slate-50/50'
                }`}
              >
                {/* Banner Preview Card */}
                <div className={`rounded-2xl p-6 text-white bg-gradient-to-r ${promo.bg_color} relative overflow-hidden shadow-md mb-4`}>
                  <div className="flex justify-between items-start gap-4 relative z-10">
                    <div className="space-y-2 flex-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold">
                        {promo.badge || 'Offer'}
                      </span>
                      <h3 className="font-serif font-black text-lg sm:text-xl text-white tracking-tight leading-snug">
                        {promo.title}
                      </h3>
                      <p className="text-xs text-indigo-100 line-clamp-2 font-light">
                        {promo.subtitle}
                      </p>
                      {promo.discount_code && (
                        <div className="pt-2 flex items-center gap-2">
                          <span className="text-[10px] text-indigo-200">Coupon:</span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-mono font-bold text-xs">
                            {promo.discount_code}
                          </span>
                        </div>
                      )}
                    </div>

                    {promo.image && (
                      <img
                        src={promo.image}
                        alt="Promo"
                        className="w-20 h-28 object-cover rounded-xl shadow-lg shrink-0 hidden sm:block"
                      />
                    )}
                  </div>
                </div>

                {/* Controls Bar */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${promo.active === 1 ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                    <span className="font-bold text-slate-700">
                      {promo.active === 1 ? 'Live on Home Page' : 'Draft / Inactive'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleActive(promo.id)}
                      className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-colors ${
                        promo.active === 1
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {promo.active === 1 ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{promo.active === 1 ? 'Hide from Users' : 'Make Live'}</span>
                    </button>

                    <button
                      onClick={() => handleDelete(promo.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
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
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/80">
            <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No Promotional Banners Yet</h3>
            <p className="text-xs text-slate-400 mt-1 mb-6">
              Create your first dynamic banner campaign to showcase on the user's home page.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="px-6 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Create Banner
            </button>
          </div>
        )}

      </div>

      {/* Create Dynamic Banner Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 my-8">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-black font-serif text-slate-900">
                  New Dynamic Home Promotion
                </h2>
                <p className="text-xs text-slate-500">Updates the customer's homepage in real time</p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Campaign Headline *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Exclusive Weekend Book Haul · Flat 30% Off"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subtitle / Description</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Save on award-winning literature, algorithms, and timeless paperbacks..."
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Badge Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Special Offer, Staff Pick"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Promo Coupon Code</label>
                  <input
                    type="text"
                    placeholder="e.g. READ20, FLASH30"
                    value={formData.discount_code}
                    onChange={(e) => setFormData({ ...formData, discount_code: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-mono uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Button Text</label>
                  <input
                    type="text"
                    placeholder="e.g. Shop Collection"
                    value={formData.button_text}
                    onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Button Link URL</label>
                  <input
                    type="text"
                    placeholder="/shop or /shop?category=Fiction"
                    value={formData.button_link}
                    onChange={(e) => setFormData({ ...formData, button_link: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Background Gradient</label>
                <select
                  value={formData.bg_color}
                  onChange={(e) => setFormData({ ...formData, bg_color: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                >
                  <option value="from-indigo-950 via-indigo-900 to-slate-900">Midnight Indigo</option>
                  <option value="from-violet-950 via-purple-900 to-indigo-950">Deep Violet & Purple</option>
                  <option value="from-slate-900 via-slate-800 to-indigo-950">Slate Obsidian</option>
                  <option value="from-rose-950 via-rose-900 to-slate-900">Crimson & Amber</option>
                  <option value="from-emerald-950 via-teal-900 to-slate-900">Emerald Forest</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xs transition-colors"
                >
                  {saving ? 'Publishing...' : 'Publish Banner Live'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
