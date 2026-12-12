import React, { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { 
  Star, ShoppingBag, Heart, Filter, LayoutGrid, List, 
  Search, X, SlidersHorizontal, BookOpen, Check 
} from 'lucide-react';
import Loading from './Loading';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filters state initialized from URL query params
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 2000 });
  const [ratingFilter, setRatingFilter] = useState(0);

  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  // Load books & categories
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [booksRes, catsRes] = await Promise.all([
          fetch('http://localhost:8080/books?limit=100'),
          fetch('http://localhost:8080/admin/listcategory')
        ]);

        if (booksRes.ok) {
          const booksData = await booksRes.json();
          setBooks(Array.isArray(booksData) ? booksData : []);
        }
        if (catsRes.ok) {
          const catsData = await catsRes.json();
          setCategories(Array.isArray(catsData) ? catsData : []);
        }
      } catch (err) {
        console.error("Error loading shop data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Sync state if URL query params change
  useEffect(() => {
    const urlCat = searchParams.get("category");
    const urlSearch = searchParams.get("search");
    const urlSort = searchParams.get("sort");

    if (urlCat) setSelectedCategory(urlCat);
    if (urlSearch) setSearchTerm(urlSearch);
    if (urlSort) setSortBy(urlSort);
  }, [searchParams]);

  // Handle category change
  const handleCategorySelect = (catName) => {
    setSelectedCategory(catName);
    if (catName === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", catName);
    }
    setSearchParams(searchParams);
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchTerm("");
    setSortBy("newest");
    setPriceRange({ min: 0, max: 2000 });
    setRatingFilter(0);
    setSearchParams({});
  };

  // Client-side filtering & sorting for instant responsiveness
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        // Category
        if (selectedCategory !== "All" && book.category !== selectedCategory) {
          return false;
        }
        // Search
        if (searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          const matchTitle = book.name?.toLowerCase().includes(term);
          const matchAuthor = book.author?.toLowerCase().includes(term);
          const matchCategory = book.category?.toLowerCase().includes(term);
          if (!matchTitle && !matchAuthor && !matchCategory) return false;
        }
        // Price
        const price = parseFloat(book.price);
        if (price < priceRange.min || price > priceRange.max) {
          return false;
        }
        // Rating
        if (ratingFilter > 0 && (book.rating || 0) < ratingFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return parseFloat(a.price) - parseFloat(b.price);
        if (sortBy === "price-desc") return parseFloat(b.price) - parseFloat(a.price);
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sortBy === "title") return a.name.localeCompare(b.name);
        return b.id - a.id; // newest
      });
  }, [books, selectedCategory, searchTerm, priceRange, ratingFilter, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50/60 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2">
            <Link to="/home" className="hover:text-slate-700">Home</Link>
            <span>/</span>
            <span className="text-indigo-600">Browse Catalog</span>
          </div>
          <h1 className="text-3xl font-black font-serif text-slate-900 tracking-tight">
            Explore All Books
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Discover {books.length} titles across literature, technology, personal growth, and science.
          </p>
        </div>

        {/* Top Control Bar */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search inside shop */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search catalog by title, author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white text-slate-800"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls: Sort & Layout Toggle */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-slate-100 rounded-xl text-slate-700"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  searchParams.set("sort", e.target.value);
                  setSearchParams(searchParams);
                }}
                className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="rating">Customer Rating</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title">Alphabetical (A-Z)</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg text-slate-600 transition-colors ${
                  viewMode === "grid" ? "bg-white shadow-xs text-indigo-600" : "hover:text-slate-900"
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-lg text-slate-600 transition-colors ${
                  viewMode === "list" ? "bg-white shadow-xs text-indigo-600" : "hover:text-slate-900"
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar + Book Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* SIDEBAR FILTERS (Desktop) */}
          <aside className="hidden md:block md:col-span-3 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <Filter className="w-4 h-4 text-indigo-600" />
                <span>Filter Catalog</span>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-rose-500 hover:text-rose-600"
              >
                Reset
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Categories</h3>
              <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
                <button
                  onClick={() => handleCategorySelect("All")}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                    selectedCategory === "All"
                      ? "bg-indigo-50 text-indigo-600 font-bold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span>All Genres</span>
                  {selectedCategory === "All" && <Check className="w-3.5 h-3.5" />}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id || cat.category_name}
                    onClick={() => handleCategorySelect(cat.category_name)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                      selectedCategory === cat.category_name
                        ? "bg-indigo-50 text-indigo-600 font-bold"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="truncate">{cat.category_name}</span>
                    {selectedCategory === cat.category_name && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Max Price: ₹{priceRange.max}
              </h3>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-medium">
                <span>₹100</span>
                <span>₹2,000</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Customer Rating</h3>
              <div className="space-y-1">
                {[0, 4.5, 4.0].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setRatingFilter(rate)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 ${
                      ratingFilter === rate ? "bg-amber-50 text-amber-900 font-bold" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {rate === 0 ? (
                      <span>All Ratings</span>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <span className="text-amber-500 font-bold">{rate}★</span>
                        <span>& above</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* BOOKS RESULT SECTION */}
          <main className="md:col-span-9">
            {loading ? (
              <Loading />
            ) : filteredBooks.length > 0 ? (
              viewMode === "grid" ? (
                // GRID VIEW
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                          {/* Image */}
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

                          {/* Wishlist Button */}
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

                        {/* Details */}
                        <div className="mt-4 flex flex-col flex-1">
                          <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                            {book.category}
                          </span>
                          <Link to={`/bookdetail/${book.id}`}>
                            <h3 className="font-bold text-slate-900 text-sm mt-1 line-clamp-2 hover:text-indigo-600 transition-colors">
                              {book.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">by {book.author}</p>

                          {/* Ratings */}
                          <div className="flex items-center gap-1.5 mt-2">
                            <div className="flex text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(book.rating || 4.5) ? "fill-amber-400" : "text-slate-200"}`} />
                              ))}
                            </div>
                            <span className="text-xs font-bold text-slate-700">{book.rating || 4.5}</span>
                            <span className="text-[11px] text-slate-400">({book.reviews_count || 10})</span>
                          </div>

                          {/* Price & Action */}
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
                // LIST VIEW
                <div className="space-y-4">
                  {filteredBooks.map((book) => {
                    const inWishlist = isInWishlist(book.id);
                    return (
                      <div
                        key={book.id}
                        className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-center"
                      >
                        <Link to={`/bookdetail/${book.id}`} className="w-32 h-44 rounded-2xl overflow-hidden shrink-0 bg-slate-100">
                          <img
                            src={book.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"}
                            alt={book.name}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"; }}
                          />
                        </Link>

                        <div className="flex-1 space-y-1.5 w-full">
                          <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                            {book.category}
                          </span>
                          <Link to={`/bookdetail/${book.id}`}>
                            <h3 className="font-bold text-slate-900 text-base hover:text-indigo-600 transition-colors">
                              {book.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-slate-500">Author: {book.author} · Publisher: {book.publisher || 'Global Press'}</p>
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed pt-1">
                            {book.description || "An extraordinary literary journey addressing essential modern themes."}
                          </p>

                          <div className="flex items-center gap-1.5 pt-1">
                            <span className="text-xs font-bold text-amber-500">{book.rating || 4.5} ★</span>
                            <span className="text-xs text-slate-400">({book.reviews_count || 12} reviews)</span>
                          </div>
                        </div>

                        <div className="sm:border-l sm:border-slate-100 sm:pl-6 flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
                          <div>
                            <p className="text-xl font-black text-slate-900">₹{book.price}</p>
                            {book.original_price > book.price && (
                              <p className="text-xs text-slate-400 line-through text-right">₹{book.original_price}</p>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleWishlist(book)}
                              className={`p-2.5 rounded-xl border transition-colors ${
                                inWishlist ? "border-rose-200 bg-rose-50 text-rose-600" : "border-slate-200 text-slate-400 hover:text-rose-600"
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${inWishlist ? "fill-rose-500" : ""}`} />
                            </button>
                            <button
                              onClick={() => addToCart(book, 1)}
                              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add to Cart</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/80">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">No matching books found</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Try adjusting your search criteria, widening the price range, or selecting another category.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>

        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end md:hidden">
          <div className="w-80 bg-white h-full p-6 space-y-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <Filter className="w-4 h-4 text-indigo-600" />
                <span>Filters</span>
              </div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Categories</h3>
              <div className="space-y-1">
                <button
                  onClick={() => { handleCategorySelect("All"); setMobileFilterOpen(false); }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                    selectedCategory === "All" ? "bg-indigo-50 text-indigo-600 font-bold" : "text-slate-600"
                  }`}
                >
                  All Genres
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id || cat.category_name}
                    onClick={() => { handleCategorySelect(cat.category_name); setMobileFilterOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold ${
                      selectedCategory === cat.category_name ? "bg-indigo-50 text-indigo-600 font-bold" : "text-slate-600"
                    }`}
                  >
                    {cat.category_name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Max Price: ₹{priceRange.max}
              </h3>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => { resetFilters(); setMobileFilterOpen(false); }}
                className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
