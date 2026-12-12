import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSellerAuth } from './SellerAuthContext';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, 
  Image as ImageIcon, Percent, Star
} from 'lucide-react';

export default function SellerEditBook() {
  const { id } = useParams();
  const { seller } = useSellerAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    author: '',
    price: '',
    original_price: '',
    quantity: '',
    publisher: '',
    publish_date: '',
    pages: '',
    langauge: '',
    isbn10: '',
    isbn13: '',
    image: '',
    description: '',
    featured: false
  });

  useEffect(() => {
    async function loadData() {
      try {
        const [bookRes, catRes] = await Promise.all([
          fetch(`http://localhost:8080/book/details/${id}`),
          fetch('http://localhost:8080/admin/listcategory')
        ]);

        if (catRes.ok) {
          const cats = await catRes.json();
          if (Array.isArray(cats)) setCategories(cats);
        }

        if (bookRes.ok) {
          const book = await bookRes.json();
          setFormData({
            name: book.name || '',
            category: book.category || 'Technology & Coding',
            author: book.author || '',
            price: book.price || '',
            original_price: book.original_price || book.price || '',
            quantity: book.quantity !== undefined ? book.quantity : '10',
            publisher: book.publisher || seller?.store_name || '',
            publish_date: book.publish_date ? book.publish_date.split('T')[0] : '',
            pages: book.pages || '280',
            langauge: book.langauge || 'English',
            isbn10: book.isbn10 || '',
            isbn13: book.isbn13 || '',
            image: book.image || '',
            description: book.description || '',
            featured: book.featured === 1 || book.featured === true
          });
        }
      } catch (err) {
        console.error("Error loading book:", err);
        setError("Failed to load book details.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id, seller?.store_name]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const discountPercent = formData.original_price && formData.price && parseFloat(formData.original_price) > parseFloat(formData.price)
    ? Math.round(((parseFloat(formData.original_price) - parseFloat(formData.price)) / parseFloat(formData.original_price)) * 100)
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim() || !formData.price || !formData.category) {
      setError('Please provide Book Title, Category, and Price.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...formData,
        seller_id: seller?.id
      };

      const res = await fetch(`http://localhost:8080/seller/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to update book.');
      }

      setSuccess('Book listing updated successfully!');
      setTimeout(() => {
        navigate('/seller/books');
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-xs text-slate-400 animate-pulse">
        Loading book details...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/seller/books"
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
              Edit Book Listing
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Update book metadata, price, and stock quantity for #{id}.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 shadow-xs">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Main Studio Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: 8 Columns */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
          
          {/* Section 1: Book Info */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              1. Book Details & Description
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Book Title *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Author *
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Genre / Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                >
                  {categories.length > 0 ? (
                    categories.map((c) => (
                      <option key={c.id || c.category_name} value={c.category_name}>
                        {c.category_name}
                      </option>
                    ))
                  ) : (
                    <option value={formData.category}>{formData.category}</option>
                  )}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Description / Synopsis
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

            </div>
          </div>

          {/* Section 2: Pricing & Stock */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              2. Price & Inventory
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Selling Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 font-mono font-bold focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Original MRP (₹)
                </label>
                <input
                  type="number"
                  name="original_price"
                  value={formData.original_price}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 font-mono focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
                {discountPercent > 0 && (
                  <span className="text-[11px] text-emerald-700 font-bold mt-1.5 inline-flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    <span>{discountPercent}% discount badge</span>
                  </span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-xs text-slate-900 font-mono focus:outline-hidden focus:bg-white focus:border-indigo-600"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Media & Publishing */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              3. Cover Image & Publisher Attributes
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Cover Image URL
                </label>
                <div className="relative">
                  <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 pl-10 pr-4 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Publisher</label>
                  <input
                    type="text"
                    name="publisher"
                    value={formData.publisher}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Pages</label>
                  <input
                    type="number"
                    name="pages"
                    value={formData.pages}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Language</label>
                  <input
                    type="text"
                    name="langauge"
                    value={formData.langauge}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-hidden focus:bg-white focus:border-indigo-600"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="w-4 h-4 rounded-md accent-indigo-600"
                />
                <span className="text-xs text-slate-700 font-semibold">
                  Featured on Home Storefront
                </span>
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Link
              to="/seller/books"
              className="px-6 py-3 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors shadow-xs"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/25 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {saving ? (
                <span>Saving Changes...</span>
              ) : (
                <>
                  <span>Save Book Updates</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>

        {/* Right Sticky Preview: 4 Columns */}
        <div className="lg:col-span-4 sticky top-24 space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Customer Storefront Preview
          </span>

          <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-sm space-y-4">
            
            {/* Cover Mock */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
              <img
                src={formData.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"; }}
              />
              {discountPercent > 0 && (
                <div className="absolute top-2.5 left-2.5 bg-rose-500 text-white font-black text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                  {discountPercent}% OFF
                </div>
              )}
            </div>

            {/* Book Meta */}
            <div>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                {formData.category || 'Category'}
              </span>
              <h4 className="font-bold text-slate-900 text-sm mt-0.5 line-clamp-1">
                {formData.name || 'Untitled Book'}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">by {formData.author || 'Author'}</p>

              <div className="flex items-center gap-1.5 mt-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-700">5.0</span>
                <span className="text-[11px] text-slate-400">(Verified Edition)</span>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                <div>
                  <span className="text-base font-black text-slate-900 font-mono">
                    ₹{formData.price || '0'}
                  </span>
                  {formData.original_price && parseFloat(formData.original_price) > parseFloat(formData.price) && (
                    <span className="text-xs text-slate-400 line-through ml-1.5 font-mono">
                      ₹{formData.original_price}
                    </span>
                  )}
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold text-[11px]">
                  Add to Cart
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
