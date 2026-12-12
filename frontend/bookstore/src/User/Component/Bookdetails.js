import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import { 
  Star, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCw, 
  BookOpen, ChevronRight, MessageSquare 
} from 'lucide-react';
import Loading from './Loading';

export default function Bookdetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useShop();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedBooks, setRelatedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview"); // overview | specs | reviews

  // New review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    async function loadBookData() {
      setLoading(true);
      try {
        const [bookRes, reviewsRes] = await Promise.all([
          fetch(`http://localhost:8080/book/details/${id}`),
          fetch(`http://localhost:8080/reviews/${id}`)
        ]);

        if (bookRes.ok) {
          const data = await bookRes.json();
          const bookData = Array.isArray(data) ? data[0] : data;
          setBook(bookData);

          // Fetch related books by category
          if (bookData?.category) {
            const relRes = await fetch(`http://localhost:8080/books?category=${encodeURIComponent(bookData.category)}&limit=4`);
            if (relRes.ok) {
              const relData = await relRes.json();
              setRelatedBooks(relData.filter(b => b.id !== bookData.id));
            }
          }
        }

        if (reviewsRes.ok) {
          const revs = await reviewsRes.json();
          setReviews(Array.isArray(revs) ? revs : []);
        }
      } catch (err) {
        console.error("Error fetching book:", err);
      } finally {
        setLoading(false);
      }
    }

    loadBookData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleBuyNow = () => {
    if (book) {
      addToCart(book, quantity);
      navigate("/checkout");
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast("Please log in to submit a review", "error");
      navigate("/users/login");
      return;
    }
    if (!reviewComment.trim()) {
      showToast("Please write a comment", "error");
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await fetch("http://localhost:8080/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          book_id: book.id,
          uid: user.id,
          user_name: `${user.firstname} ${user.lastname || ""}`.trim() || user.email,
          rating: reviewRating,
          comment: reviewComment
        })
      });

      if (res.ok) {
        showToast("Review submitted successfully!");
        setReviewComment("");
        // Refresh reviews
        const refreshed = await fetch(`http://localhost:8080/reviews/${id}`);
        if (refreshed.ok) setReviews(await refreshed.json());
      } else {
        showToast("Failed to post review", "error");
      }
    } catch (err) {
      showToast("Error posting review", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="py-24"><Loading /></div>;
  if (!book) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <BookOpen className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900">Book Not Found</h2>
        <p className="text-slate-500 mt-1 mb-6">The book you are looking for does not exist or has been removed.</p>
        <Link to="/shop" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(book.id);
  const discount = book.original_price > book.price 
    ? Math.round(((book.original_price - book.price) / book.original_price) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-slate-50/60 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-8">
          <Link to="/home" className="hover:text-slate-700">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-slate-700">Books</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-indigo-600 truncate max-w-xs">{book.name}</span>
        </div>

        {/* Top Book Presentation Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Cover Image */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-slate-100 group">
                <img
                  src={book.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"}
                  alt={book.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"; }}
                />
                {discount > 0 && (
                  <div className="absolute top-4 left-4 bg-rose-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-md">
                    SAVE {discount}%
                  </div>
                )}
              </div>

              {/* Guarantees Box */}
              <div className="grid grid-cols-3 gap-2 w-full max-w-sm mt-6 text-center text-slate-600">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <Truck className="w-5 h-5 mx-auto text-indigo-600 mb-1" />
                  <p className="text-[10px] font-bold">Fast Delivery</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <ShieldCheck className="w-5 h-5 mx-auto text-emerald-600 mb-1" />
                  <p className="text-[10px] font-bold">Original Print</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <RefreshCw className="w-5 h-5 mx-auto text-amber-600 mb-1" />
                  <p className="text-[10px] font-bold">7-Day Return</p>
                </div>
              </div>
            </div>

            {/* Right Book Details & Actions */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold text-xs uppercase tracking-wider mb-2">
                  {book.category}
                </div>
                <h1 className="text-2xl sm:text-4xl font-black font-serif text-slate-900 tracking-tight leading-snug">
                  {book.name}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-2 font-medium">
                  Authored by <span className="text-slate-900 font-semibold">{book.author}</span>
                </p>
              </div>

              {/* Ratings & Reviews summary */}
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(book.rating || 4.5) ? "fill-amber-400" : "text-slate-200"}`} />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-800">{book.rating || 4.5}</span>
                <span className="text-slate-300">·</span>
                <span className="text-xs text-slate-500 font-medium">
                  {book.reviews_count || reviews.length || 15} verified reviews
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                  In Stock ({book.quantity || 20} copies available)
                </span>
              </div>

              {/* Price Display */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-black text-slate-900">₹{book.price}</span>
                {book.original_price > book.price && (
                  <span className="text-lg text-slate-400 line-through">₹{book.original_price}</span>
                )}
                {discount > 0 && (
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg">
                    You save ₹{Math.round(book.original_price - book.price)} ({discount}%)
                  </span>
                )}
              </div>

              {/* Description Snippet */}
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {book.description || "An immersive, beautifully penned literary work illuminating core philosophies and profound questions of our modern existence."}
              </p>

              {/* Action Buttons & Quantity */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-600">Quantity:</span>
                  <div className="flex items-center border border-slate-200 rounded-2xl bg-slate-50 overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-sm font-bold text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => addToCart(book, quantity)}
                    className="flex-1 sm:flex-none px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="flex-1 sm:flex-none px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md shadow-indigo-600/20 transition-all"
                  >
                    Buy Now
                  </button>

                  <button
                    onClick={() => toggleWishlist(book)}
                    className={`p-3.5 rounded-2xl border transition-colors ${
                      inWishlist 
                        ? "border-rose-300 bg-rose-50 text-rose-600" 
                        : "border-slate-200 hover:border-rose-300 text-slate-500 hover:text-rose-600"
                    }`}
                    title={inWishlist ? "Saved in wishlist" : "Add to wishlist"}
                  >
                    <Heart className={`w-5 h-5 ${inWishlist ? "fill-rose-500" : ""}`} />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Tabbed Section: Overview, Specs, Reviews */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs mb-16">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "overview" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Description & Summary
            </button>
            <button
              onClick={() => setActiveTab("specs")}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "specs" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "reviews" ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Reader Reviews ({reviews.length})
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-4 max-w-3xl text-sm text-slate-700 leading-relaxed">
              <h3 className="text-lg font-bold text-slate-900 font-serif">About this Edition</h3>
              <p>
                {book.description || "Every chapter in this work has been crafted with rigorous attention to insight, practical applicability, and narrative prose. Whether you are reading for career advancement or personal inspiration, this volume delivers undeniable value."}
              </p>
              <div className="bg-indigo-50/60 p-4 rounded-2xl border border-indigo-100 mt-4">
                <p className="font-semibold text-indigo-950 text-xs">Highlights:</p>
                <ul className="list-disc list-inside mt-2 text-xs text-indigo-900 space-y-1">
                  <li>Unabridged, authentic printing with premium acid-free paper</li>
                  <li>Directly sourced from verified international distributors</li>
                  <li>Includes reader study guide and discussion questions</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: SPECS */}
          {activeTab === "specs" && (
            <div className="max-w-2xl">
              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">Author</span>
                  <span className="font-semibold text-slate-900">{book.author}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">Category / Genre</span>
                  <span className="font-semibold text-slate-900">{book.category}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">Publisher</span>
                  <span className="font-semibold text-slate-900">{book.publisher || "Global Publications"}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">Language</span>
                  <span className="font-semibold text-slate-900">{book.langauge || "English"}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">Pages</span>
                  <span className="font-semibold text-slate-900">{book.pages || "250"} pages</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">ISBN-10</span>
                  <span className="font-mono text-slate-900">{book.isbn10 || "N/A"}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">ISBN-13</span>
                  <span className="font-mono text-slate-900">{book.isbn13 || "N/A"}</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: REVIEWS */}
          {activeTab === "reviews" && (
            <div className="space-y-8">
              
              {/* Write Review Form */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 max-w-2xl">
                <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-indigo-600" />
                  Leave a Review
                </h4>
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Your Rating:</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className="p-1 text-amber-400 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-6 h-6 ${star <= reviewRating ? "fill-amber-400" : "text-slate-300"}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <textarea
                      rows="3"
                      placeholder="Share your thoughts about this book with fellow readers..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full p-3 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors"
                  >
                    {submittingReview ? "Submitting..." : "Post Review"}
                  </button>
                </form>
              </div>

              {/* Reviews List */}
              <div className="space-y-4 max-w-2xl">
                {reviews.length > 0 ? (
                  reviews.map((rev) => (
                    <div key={rev.rid} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-xs text-slate-900">{rev.user_name}</span>
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? "fill-amber-400" : "text-slate-200"}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">No reviews yet for this title. Be the first to review!</p>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <div>
            <h3 className="text-xl font-bold font-serif text-slate-900 mb-6">You May Also Like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedBooks.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/bookdetail/${rel.id}`}
                  className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs hover:shadow-md transition-all group block"
                >
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 mb-3">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h4 className="font-bold text-xs text-slate-900 truncate">{rel.name}</h4>
                  <p className="text-[11px] text-slate-500 truncate">{rel.author}</p>
                  <p className="text-xs font-black text-indigo-600 mt-2">₹{rel.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
