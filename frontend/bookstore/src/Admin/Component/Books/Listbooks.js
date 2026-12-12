import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Edit3, Trash2, Plus, 
  ChevronLeft, ChevronRight, AlertCircle 
} from 'lucide-react';
import Loading from '../../../User/Component/Loading';

export default function Listbooks() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState({ open: false, book: null });
  const itemsPerPage = 10;

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8080/admin/bookslist/undefined');
      if (res.ok) {
        const data = await res.json();
        setBooks(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDeleteBook = async () => {
    if (!deleteModal.book) return;
    try {
      const res = await fetch(`http://localhost:8080/admin/deletebooks/${deleteModal.book.id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setBooks(books.filter((b) => b.id !== deleteModal.book.id));
        setDeleteModal({ open: false, book: null });
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  // Filtered books
  const filtered = books.filter((b) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      b.name?.toLowerCase().includes(term) ||
      b.author?.toLowerCase().includes(term) ||
      b.category?.toLowerCase().includes(term)
    );
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const currentBooks = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-slate-50/70 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
              Manage Book Catalog
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Total {books.length} titles in inventory. Update pricing, stock, and descriptions.
            </p>
          </div>

          <Link
            to="/dashboard/addbooks"
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Book</span>
          </Link>
        </div>

        {/* Search & Count Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search by title, author, category..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <span className="text-xs font-medium text-slate-500">
            Showing {currentBooks.length} of {filtered.length} books
          </span>
        </div>

        {/* Catalog Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          {loading ? (
            <div className="py-20"><Loading /></div>
          ) : currentBooks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-6">Book</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Price</th>
                    <th className="py-3.5 px-4">Stock</th>
                    <th className="py-3.5 px-4">Pages</th>
                    <th className="py-3.5 px-4">Publisher</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentBooks.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/50 transition-colors">
                      
                      {/* Thumbnail & Title */}
                      <td className="py-4 px-6 flex items-center gap-3">
                        <img
                          src={b.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"}
                          alt={b.name}
                          className="w-10 h-14 object-cover rounded-lg bg-slate-100 shrink-0"
                          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"; }}
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate max-w-xs">{b.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{b.author}</p>
                          {b.isbn13 && <p className="text-[10px] text-slate-400 font-mono">ISBN: {b.isbn13}</p>}
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 whitespace-nowrap">
                          {b.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="py-4 px-4 font-black text-slate-900">
                        ₹{b.price}
                      </td>

                      {/* Stock */}
                      <td className="py-4 px-4">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          b.quantity > 5 
                            ? 'bg-emerald-50 text-emerald-700' 
                            : 'bg-amber-50 text-amber-700'
                        }`}>
                          {b.quantity} copies
                        </span>
                      </td>

                      {/* Pages */}
                      <td className="py-4 px-4 text-slate-600">
                        {b.pages || 250} pp.
                      </td>

                      {/* Publisher */}
                      <td className="py-4 px-4 text-slate-500 truncate max-w-[150px]">
                        {b.publisher || 'N/A'}
                      </td>

                      {/* Action buttons */}
                      <td className="py-4 px-6 text-right space-x-2 whitespace-nowrap">
                        <Link
                          to={`/dashboard/onebook/${b.id}`}
                          className="p-2 inline-flex text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Edit Book"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteModal({ open: true, book: b })}
                          className="p-2 inline-flex text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Book"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-400 text-xs">
              No books found matching "{searchTerm}"
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">Delete Book?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to delete <strong>"{deleteModal.book?.name}"</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setDeleteModal({ open: false, book: null })}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteBook}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
