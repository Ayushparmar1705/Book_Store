import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../../context/ShopContext';
import { 
  Star, ShoppingBag, Heart, ArrowRight, Sparkles, BookOpen, 
  Compass, Copy, Check, ChevronLeft, ChevronRight, Tag,
  Truck, ShieldCheck, RotateCcw, Lock, Percent
} from 'lucide-react';
import Loading from './Loading';

export default function Home() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [activePromoIndex, setActivePromoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [copiedCoupon, setCopiedCoupon] = useState('');

  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [booksRes, catsRes, promoRes] = await Promise.all([
          fetch('http://localhost:8080/books?limit=12'),
          fetch('http://localhost:8080/admin/listcategory'),
          fetch('http://localhost:8080/promotions')
        ]);

        if (booksRes.ok) {
          const booksData = await booksRes.json();
          setBooks(Array.isArray(booksData) ? booksData : []);
        }

        if (catsRes.ok) {
          const catsData = await catsRes.json();
          setCategories(Array.isArray(catsData) ? catsData : []);
        }

        if (promoRes.ok) {
          const promoData = await promoRes.json();
          setPromotions(Array.isArray(promoData) ? promoData : []);
        }
      } catch (err) {
        console.error("Error loading home data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Auto-play dynamic advertisement carousel every 6 seconds
  useEffect(() => {
    if (promotions.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setActivePromoIndex((prev) => (prev + 1) % promotions.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [promotions.length, isPaused]);

  const handleNextPromo = () => {
    if (promotions.length === 0) return;
    setActivePromoIndex((prev) => (prev + 1) % promotions.length);
  };

  const handlePrevPromo = () => {
    if (promotions.length === 0) return;
    setActivePromoIndex((prev) => (prev === 0 ? promotions.length - 1 : prev - 1));
  };

  const handleCopyCoupon = (code) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(''), 2500);
  };

  const filteredBooks = selectedCategory === "All"
    ? books
    : books.filter(b => b.category === selectedCategory);

  const activePromo = promotions[activePromoIndex] || promotions[0] || null;

  return (
    <div className="min-h-screen bg-slate-50/50">
      
      {/* =========================================================================
          DYNAMIC ADVERTISEMENT HERO SECTION (Powered by Dynamic Database API)
          Replaces the static header with an industry-grade ad showcase
         ========================================================================= */}
      <section 
        className="relative overflow-hidden bg-slate-950 text-white"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Subtle background mesh grid */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none"></div>

        {loading ? (
          /* Loading Skeleton for Ad Hero */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="h-6 bg-slate-800 rounded-full w-48"></div>
                <div className="h-12 bg-slate-800 rounded-2xl w-3/4"></div>
                <div className="h-6 bg-slate-800 rounded-xl w-full"></div>
                <div className="h-12 bg-slate-800 rounded-2xl w-56"></div>
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-64 h-80 bg-slate-800 rounded-3xl"></div>
              </div>
            </div>
          </div>
        ) : activePromo ? (
          /* Live Dynamic Advertisement Showcase */
          <div className="relative z-10">
            {/* Dynamic Ambient Background Glow */}
            <div className={`absolute inset-0 bg-gradient-to-br ${activePromo.bg_color || 'from-indigo-950 via-slate-900 to-indigo-900'} opacity-95 transition-all duration-700`}></div>
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                
                {/* Left Column: Dynamic Ad Messaging & Actions */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  
                  {/* Campaign Pill Badges */}
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold tracking-wide">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      Live Campaign
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-200 text-xs font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      {activePromo.badge || 'Sponsored Spotlight'}
                    </span>

                    {promotions.length > 1 && (
                      <span className="text-xs font-mono text-slate-400">
                        {String(activePromoIndex + 1).padStart(2, '0')} / {String(promotions.length).padStart(2, '0')}
                      </span>
                    )}
                  </div>

                  {/* Dynamic Ad Headline & Copy with Animated Key */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePromo.id || activePromoIndex}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-4"
                    >
                      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black font-serif tracking-tight text-white leading-[1.15]">
                        {activePromo.title}
                      </h1>

                      <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                        {activePromo.subtitle}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Interactive Coupon Code Snippet & Call to Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    {activePromo.discount_code && (
                      <div className="flex items-center gap-2.5 bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl">
                        <Tag className="w-4 h-4 text-amber-400" />
                        <div className="text-left">
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Coupon Code</p>
                          <span className="font-mono font-extrabold text-amber-300 text-sm tracking-wider">
                            {activePromo.discount_code}
                          </span>
                        </div>
                        <button
                          onClick={() => handleCopyCoupon(activePromo.discount_code)}
                          className="ml-2 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-all flex items-center gap-1.5 text-xs font-semibold"
                          title="Click to copy coupon code"
                        >
                          {copiedCoupon === activePromo.discount_code ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Primary CTA linked to dynamic promo target */}
                    <Link
                      to={activePromo.button_link || '/shop'}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <span>{activePromo.button_text || 'Claim Offer & Shop Now'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {/* Secondary Catalog Explore Link */}
                    <Link
                      to="/shop"
                      className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
                    >
                      <span>Browse All Books</span>
                    </Link>
                  </div>

                  {/* Campaign Switcher Pills (Amazon/Audible style tabs) */}
                  {promotions.length > 1 && (
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                        Active Campaigns:
                      </p>
                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                        {promotions.map((promo, idx) => (
                          <button
                            key={promo.id || idx}
                            onClick={() => setActivePromoIndex(idx)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all text-left flex items-center gap-2 ${
                              activePromoIndex === idx
                                ? 'bg-white text-slate-950 font-bold shadow-lg scale-105 ring-2 ring-amber-400'
                                : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${activePromoIndex === idx ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
                            <span className="truncate max-w-[150px]">{promo.badge || promo.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Right Column: High-Impact Visual Ad Banner & Media Preview */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
                  
                  {/* Floating Chevron Nav Left */}
                  {promotions.length > 1 && (
                    <button
                      onClick={handlePrevPromo}
                      className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-2xl hover:scale-110 active:scale-95 transition-all"
                      aria-label="Previous advertisement"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  )}

                  {/* Floating Chevron Nav Right */}
                  {promotions.length > 1 && (
                    <button
                      onClick={handleNextPromo}
                      className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center backdrop-blur-md shadow-2xl hover:scale-110 active:scale-95 transition-all"
                      aria-label="Next advertisement"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}

                  {/* Dynamic Ad Media Showcase Card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePromo.id || activePromoIndex}
                      initial={{ opacity: 0, scale: 0.92, rotateY: 10 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.92, rotateY: -10 }}
                      transition={{ duration: 0.5 }}
                      className="relative w-64 sm:w-72 md:w-80 group"
                    >
                      {/* Ambient Image Glow */}
                      <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/30 via-indigo-500/30 to-purple-500/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>

                      <div className="relative bg-slate-900/90 rounded-3xl p-4.5 border border-white/20 shadow-2xl backdrop-blur-xl overflow-hidden">
                        
                        {/* Book Image */}
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-950 shadow-inner">
                          <img
                            src={activePromo.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"}
                            alt={activePromo.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => {
                              e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80";
                            }}
                          />

                          {/* Exclusive Offer Tag */}
                          <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                            <Percent className="w-3.5 h-3.5" />
                            <span>Featured Deal</span>
                          </div>

                          {/* Quick Bottom Overlay */}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-4">
                            <div className="flex items-center gap-1 text-amber-400 text-xs">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                              ))}
                              <span className="text-white font-bold ml-1.5 text-xs">Publisher Verified</span>
                            </div>
                          </div>
                        </div>

                        {/* Card Info Footer */}
                        <div className="mt-4 flex items-center justify-between text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                              Promotional Spotlight
                            </span>
                            <span className="text-white font-bold truncate block max-w-[170px]">
                              {activePromo.title}
                            </span>
                          </div>
                          <Link
                            to={activePromo.button_link || '/shop'}
                            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] transition-colors"
                          >
                            Explore &rarr;
                          </Link>
                        </div>

                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Dot Indicators */}
                  {promotions.length > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-6">
                      {promotions.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePromoIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            activePromoIndex === idx 
                              ? 'w-8 bg-amber-400' 
                              : 'w-2 bg-white/30 hover:bg-white/60'
                          }`}
                          aria-label={`Go to promotion ${idx + 1}`}
                        />
                      ))}
                    </div>
                  )}

                </div>

              </div>
            </div>
          </div>
        ) : (
          /* Graceful Fallback if No Promotions Active */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <h1 className="text-4xl font-serif font-black text-white">Welcome to BookNest</h1>
            <p className="text-slate-300 mt-2">Explore thousands of curated titles and bestsellers.</p>
            <Link to="/shop" className="mt-6 inline-block px-8 py-3 rounded-2xl bg-indigo-600 text-white font-bold">
              Explore Catalog
            </Link>
          </div>
        )}

        {/* Dynamic Ad Progress Line */}
        {promotions.length > 1 && !isPaused && (
          <div className="w-full h-1 bg-white/10 relative overflow-hidden">
            <motion.div
              key={activePromoIndex}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
              className="h-full bg-gradient-to-r from-amber-400 to-indigo-400"
            />
          </div>
        )}
      </section>

      {/* =========================================================================
          STORE VALUE PROPOSITION BAR (Industry Standard E-Commerce Guarantees)
         ========================================================================= */}
      <section className="bg-white border-b border-slate-200/80 shadow-xs relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Free Express Delivery</h4>
                <p className="text-[11px] text-slate-500">On all orders above ₹499</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">100% Genuine Editions</h4>
                <p className="text-[11px] text-slate-500">Direct publisher certified</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">7-Day Easy Returns</h4>
                <p className="text-[11px] text-slate-500">Hassle-free replacement</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">256-Bit Secure Payment</h4>
                <p className="text-[11px] text-slate-500">UPI, Cards & NetBanking</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          CATEGORY PILLS FILTER
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-10">
        <div className="bg-white rounded-3xl shadow-xs border border-slate-200/80 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
              <Compass className="w-5 h-5 text-indigo-600" />
              <span>Explore by Category</span>
            </div>
            <Link to="/shop" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View All Genres <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                selectedCategory === "All"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20 scale-105"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id || cat.category_name}
                onClick={() => setSelectedCategory(cat.category_name)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.category_name
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20 scale-105"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {cat.category_name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CATALOG GRID & FEATURED BOOKS
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Handpicked Selections</span>
            <h2 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 tracking-tight mt-1">
              {selectedCategory === "All" ? "Featured Books in Store" : selectedCategory}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Showing {filteredBooks.length} titles
          </span>
        </div>

        {loading ? (
          <Loading />
        ) : filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredBooks.map((book) => {
              const inWishlist = isInWishlist(book.id);
              const discount = book.original_price > book.price 
                ? Math.round(((book.original_price - book.price) / book.original_price) * 100) 
                : 0;

              return (
                <div 
                  key={book.id}
                  className="bg-white rounded-3xl p-4 shadow-xs hover:shadow-xl border border-slate-200/80 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="relative">
                    <Link to={`/bookdetail/${book.id}`} className="block overflow-hidden rounded-2xl aspect-[3/4] bg-slate-100 relative">
                      <img
                        src={book.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"}
                        alt={book.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"; }}
                      />
                      {discount > 0 && (
                        <div className="absolute top-2.5 left-2.5 bg-rose-500 text-white font-black text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                          {discount}% OFF
                        </div>
                      )}
                    </Link>

                    <button
                      onClick={() => toggleWishlist(book)}
                      className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${
                        inWishlist 
                          ? "bg-rose-500 text-white" 
                          : "bg-white/90 text-slate-600 hover:text-rose-600 hover:bg-white"
                      }`}
                      title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className={`w-4 h-4 ${inWishlist ? "fill-white" : ""}`} />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-col flex-1">
                    <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                      {book.category}
                    </span>
                    <Link to={`/bookdetail/${book.id}`}>
                      <h3 className="font-bold text-slate-900 text-sm mt-1 line-clamp-2 hover:text-indigo-600 transition-colors">
                        {book.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">by {book.author}</p>

                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(book.rating || 4.5) ? "fill-amber-400" : "text-slate-200"}`} />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-slate-700">{book.rating || 4.5}</span>
                      <span className="text-[11px] text-slate-400">({book.reviews_count || 12})</span>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                      <div>
                        <span className="text-base font-black text-slate-900">₹{book.price}</span>
                        {book.original_price > book.price && (
                          <span className="text-xs text-slate-400 line-through ml-1.5">₹{book.original_price}</span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(book, 1)}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-700 font-bold">No books found in this category</p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="mt-3 text-xs font-bold text-indigo-600 hover:underline"
            >
              Reset to all categories
            </button>
          </div>
        )}
      </section>

      {/* =========================================================================
          READER TESTIMONIALS & COMMUNITY PROOF
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Community Love</span>
          <h2 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 tracking-tight mt-1">
            Loved by 50,000+ Readers Across the Globe
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="flex text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <p className="text-sm text-slate-600 italic leading-relaxed">
              "The curated selection here is unparalleled. Packaging was impeccable and the delivery arrived in less than 24 hours. A breath of fresh air for book lovers!"
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                AK
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Ananya Kapoor</p>
                <p className="text-[10px] text-slate-400">Verified Reader · Mumbai</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="flex text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <p className="text-sm text-slate-600 italic leading-relaxed">
              "As a developer, having physical access to Clean Code and Pragmatic Programmer with pristine binding is invaluable. 10/10 service."
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-violet-100 text-violet-700 font-bold flex items-center justify-center text-xs">
                RS
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Rohan Sharma</p>
                <p className="text-[10px] text-slate-400">Lead Engineer · Bangalore</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="flex text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
            </div>
            <p className="text-sm text-slate-600 italic leading-relaxed">
              "Smooth checkout, instant tracking updates, and great recommendations. BookNest has become my default bookstore for both personal reads and gift sets."
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-xs">
                PM
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Pooja Mehta</p>
                <p className="text-[10px] text-slate-400">Literature Enthusiast · Delhi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
