import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useShop();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16">
        <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mb-4">
          <Heart className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black font-serif text-slate-900">Your Wishlist is Empty</h2>
        <p className="text-slate-500 text-sm mt-2 max-w-sm mb-6">
          Save items that capture your interest to read later or purchase when on discount.
        </p>
        <Link
          to="/shop"
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
        >
          <span>Explore Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-black font-serif text-slate-900 tracking-tight">
            My Wishlist ({wishlist.length})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Keep track of titles you love and add them to your cart anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map((book) => {
            const bookId = book.book_id || book.id;
            return (
              <div
                key={bookId}
                className="bg-white rounded-3xl p-4 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="relative">
                  <Link to={`/bookdetail/${bookId}`} className="block overflow-hidden rounded-2xl aspect-[3/4] bg-slate-100">
                    <img
                      src={book.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"}
                      alt={book.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"; }}
                    />
                  </Link>

                  <button
                    onClick={() => toggleWishlist(book)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-rose-500 hover:bg-rose-500 hover:text-white flex items-center justify-center shadow-md transition-all"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 flex flex-col flex-1">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                    {book.category || 'Literature'}
                  </span>
                  <Link to={`/bookdetail/${bookId}`}>
                    <h3 className="font-bold text-slate-900 text-sm mt-1 line-clamp-2 hover:text-indigo-600 transition-colors">
                      {book.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">by {book.author || 'Author'}</p>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900">₹{book.price}</span>
                    <button
                      onClick={() => addToCart(book, 1)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

