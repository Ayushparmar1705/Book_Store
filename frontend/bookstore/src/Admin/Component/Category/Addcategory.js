import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Layers, CheckCircle2 } from 'lucide-react';

export default function Addcategory() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAddcategory = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');

    if (!name.trim()) {
      setError('Please enter a category name');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:8080/admin/addcategory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });

      const data = await res.json();
      if (res.ok) {
        setMsg('Category added successfully!');
        setTimeout(() => navigate('/dashboard/listcategory'), 1200);
      } else {
        setError(data.message || 'Error adding category');
      }
    } catch (err) {
      setError('Server connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 p-6 sm:p-10 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-6 text-center">
        
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
          <Layers className="w-6 h-6" />
        </div>

        <div>
          <h2 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
            Create Category
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add a new reading genre or thematic collection.
          </p>
        </div>

        {msg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{msg}</span>
          </div>
        )}

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleAddcategory} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Genre / Category Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Science Fiction & Fantasy"
              className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
          >
            {loading ? 'Creating...' : 'Save Category'}
          </button>
        </form>

        <div className="pt-2">
          <Link to="/dashboard/listcategory" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Categories List</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
