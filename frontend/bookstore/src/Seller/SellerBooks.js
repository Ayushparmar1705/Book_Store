import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSellerAuth } from './SellerAuthContext';
import { 
  BookOpen, PlusCircle, Search, Edit2, Trash2, 
  ExternalLink, CheckCircle2, Star, RefreshCw
} from 'lucide-react';

export default function SellerBooks() {
  const { seller } = useSellerAuth();
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ open: false, book: null });
  const [actionMessage, setActionMessage] = useState('');

  const loadBooks = async () => {
    if (!seller?.id) return;
    setLoading(true);
    try {
      let url = `http://localhost:8080/seller/books/${seller.id}`;
      const params = [];
      if (search.trim()) params.push(`search=${encodeURIComponent(search.trim())}`);
      if (selectedCategory !== 'All') params.push(`category=${encodeURIComponent(selectedCategory)}`);
      if (params.length > 0) url += `?${params.join('&')}`;

      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setBooks(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Error loading seller books:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seller?.id, selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadBooks();
  };

  const handleDeleteBook = async () => {
    if (!deleteModal.book) return;
    try {
      const res = await fetch(`http://localhost:8080/seller/books/${deleteModal.book.id}?seller_id=${seller.id}`, {
        method: 'DELETE'
      });

      if (res.ok) {
        setActionMessage(`"${deleteModal.book.name}" removed from catalog.`);
        setBooks(prev => prev.filter(b => b.id !== deleteModal.book.id));
        setDeleteModal({ open: false, book: null });
        setTimeout(() => setActionMessage(''), 3000);
      }
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  const filteredBooks = books.filter(b => {
    if (stockFilter === 'InStock') return b.quantity > 5;
    if (stockFilter === 'LowStock') return b.quantity > 0 && b.quantity <= 5;
    if (stockFilter === 'OutOfStock') return b.quantity === 0;
    return true;
  });

  const categories = Array.from(new Set(books.map(b => b.category))).filter(Boolean);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
            Book Inventory & Catalog
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your published catalog titles, prices, stock levels, and storefront visibility.
          </p>
        </div>

        <Link
          to="/seller/add-book"
          className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2 self-start sm:self-auto hover:scale-105 active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Publish New Book</span>
        </Link>
      </div>

      {actionMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author, or ISBN..."
            className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl py-2 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all"
          />
        </form>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-50 border border-slate-200/90 rounded-2xl py-2 px-3 text-xs text-slate-700 font-medium focus:outline-hidden focus:bg-white focus:border-indigo-600"
          >
            <option value="All">All Genres ({books.length})</option>
            {categories.map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>

          {/* Stock Filter */}
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200/90 rounded-2xl py-2 px-3 text-xs text-slate-700 font-medium focus:outline-hidden focus:bg-white focus:border-indigo-600"
          >
            <option value="All">All Stock Levels</option>
            <option value="InStock">In Stock (&gt; 5)</option>
            <option value="LowStock">Low Stock (1-5)</option>
            <option value="OutOfStock">Out of Stock (0)</option>
          </select>

          <button
            onClick={loadBooks}
            className="p-2 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/80 transition-colors"
            title="Refresh list"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Books Table */}
      <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-xs text-slate-400 animate-pulse">
            Loading your book listings...
          </div>
        ) : filteredBooks.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-5">Book Details</th>
                  <th className="py-3.5 px-4">Genre / Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock Status</th>
                  <th className="py-3.5 px-4">Rating</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredBooks.map((book) => {
                  const isOutOfStock = book.quantity === 0;
                  const isLowStock = book.quantity > 0 && book.quantity <= 5;

                  return (
                    <tr key={book.id} className="hover:bg-slate-50/70 transition-colors">
                      
                      {/* Book Thumbnail & Info */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={book.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"}
                            alt={book.name}
                            className="w-11 h-14 object-cover rounded-xl shadow-xs shrink-0 border border-slate-100"
                            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"; }}
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 text-sm truncate max-w-xs">{book.name}</p>
                            <p className="text-xs text-slate-500 truncate mt-0.5">by {book.author || 'Author'}</p>
                            {book.isbn10 && (
                              <span className="text-[10px] font-mono text-slate-400 block mt-0.5">ISBN: {book.isbn10}</span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200/60">
                          {book.category}
                        </span>
                      </td>

                      {/* Pricing */}
                      <td className="py-4 px-4 font-mono font-bold">
                        <div>
                          <span className="text-slate-900 text-sm">₹{book.price}</span>
                          {book.original_price > book.price && (
                            <span className="text-slate-400 line-through text-xs ml-1.5 font-normal">
                              ₹{book.original_price}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Stock Quantity */}
                      <td className="py-4 px-4">
                        {isOutOfStock ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                            Out of Stock
                          </span>
                        ) : isLowStock ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                            Low Stock ({book.quantity})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            In Stock ({book.quantity})
                          </span>
                        )}
                      </td>

                      {/* Rating */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-slate-800">{book.rating || '4.8'}</span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* View on storefront */}
                          <Link
                            to={`/bookdetail/${book.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                            title="Preview on Storefront"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>

                          {/* Edit Book */}
                          <Link
                            to={`/seller/edit-book/${book.id}`}
                            className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors"
                            title="Edit Book Details"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete Book */}
                          <button
                            onClick={() => setDeleteModal({ open: true, book })}
                            className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                            title="Delete Book Listing"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center text-slate-500 space-y-3">
            <BookOpen className="w-12 h-12 mx-auto text-slate-300" />
            <h4 className="text-base font-bold text-slate-900">No Titles Listed Yet</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              You haven't added any books to your inventory yet, or no listings match your active filters.
            </p>
            <Link
              to="/seller/add-book"
              className="inline-block mt-2 px-6 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 shadow-sm transition-all"
            >
              Publish First Book &rarr;
            </Link>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.open && deleteModal.book && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 max-w-md w-full space-y-4 shadow-2xl animate-scaleUp">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Delete Book Listing?</h3>
                <p className="text-xs text-slate-500">This action permanently removes the title.</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              Are you sure you want to permanently delete <strong>"{deleteModal.book.name}"</strong> from your storefront?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteModal({ open: false, book: null })}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteBook}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-sm shadow-rose-600/30 transition-colors"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
