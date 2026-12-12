import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useShop } from "../../context/ShopContext";
import { 
  Search, ShoppingBag, Heart, User, LogOut, Menu, X, 
  BookOpen, ShieldCheck, ChevronDown, PackageCheck, Sparkles, LayoutDashboard, Store 
} from "lucide-react";

export default function Header() {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount, wishlistCount } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Live search handler
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`http://localhost:8080/search/${encodeURIComponent(searchQuery.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setSearchResults(Array.isArray(data) ? data.slice(0, 5) : []);
          setShowSearchDropdown(true);
        }
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    setUserDropdown(false);
    logout();
    navigate("/users/login");
  };

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Browse Catalog", path: "/shop" },
    { name: "Best Sellers", path: "/shop?sort=rating" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top micro announcement bar */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-indigo-100 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>Free express delivery on all orders over ₹499 | Use code <strong>READ20</strong> for 20% off</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand */}
          <Link to="/home" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1 font-serif">
                <span>Book</span>
                <span className="text-indigo-600">Nest</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">
                Premier Book Haven
              </p>
            </div>
          </Link>

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive 
                      ? "text-indigo-600 bg-indigo-50/80" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Live Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                placeholder="Search by title, author, genre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setShowSearchDropdown(true)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-100/90 border border-transparent focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 text-sm text-slate-800 placeholder-slate-400 transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </form>

            {/* Live Search Dropdown */}
            {showSearchDropdown && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                {isSearching ? (
                  <div className="p-4 text-center text-xs text-slate-400">Searching catalog...</div>
                ) : searchResults.length > 0 ? (
                  <div className="py-2 divide-y divide-slate-100">
                    {searchResults.map((book) => (
                      <Link
                        key={book.id}
                        to={`/bookdetail/${book.id}`}
                        onClick={() => setShowSearchDropdown(false)}
                        className="flex items-center gap-3 p-3 hover:bg-indigo-50/50 transition-colors"
                      >
                        <img
                          src={book.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"}
                          alt={book.name}
                          className="w-10 h-13 object-cover rounded shadow-xs"
                          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"; }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{book.name}</p>
                          <p className="text-xs text-slate-500 truncate">{book.author} · {book.category}</p>
                        </div>
                        <span className="text-sm font-bold text-indigo-600">₹{book.price}</span>
                      </Link>
                    ))}
                    <Link
                      to={`/shop?search=${encodeURIComponent(searchQuery)}`}
                      onClick={() => setShowSearchDropdown(false)}
                      className="block text-center text-xs font-semibold text-indigo-600 py-2.5 hover:bg-slate-50"
                    >
                      View all matching books &rarr;
                    </Link>
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-500">No books found for "{searchQuery}"</div>
                )}
              </div>
            )}
          </div>

          {/* Action Icons & User Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              to="/user-cart"
              className="relative p-2.5 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Seller Hub Shortcut */}
            <Link
              to="/seller/login"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 transition-all shadow-xs"
              title="Book Owner & Seller Portal"
            >
              <Store className="w-3.5 h-3.5 text-amber-600" />
              <span>Seller Hub</span>
            </Link>

            {/* User Account / Auth */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-2xl hover:bg-slate-100/80 transition-all border border-slate-200/80"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-800 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                    {user.firstname ? user.firstname[0].toUpperCase() : "U"}
                  </div>
                  <span className="hidden sm:inline-block text-xs font-semibold text-slate-800 max-w-[100px] truncate">
                    {user.firstname || "Account"}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                {userDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {user.firstname} {user.lastname || ""}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      <Link
            to="/seller/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-amber-800 bg-amber-50"
          >
            <Store className="w-4 h-4 text-amber-600" />
            <span>Book Owner / Seller Hub</span>
          </Link>

          {isAdmin && (
                        <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">
                          <ShieldCheck className="w-3 h-3" /> Administrator
                        </span>
                      )}
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
                      >
                        <User className="w-4 h-4 text-slate-400" />
                        My Profile & Settings
                      </Link>

                      <Link
                        to="/orders"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
                      >
                        <PackageCheck className="w-4 h-4 text-slate-400" />
                        My Orders
                      </Link>

                      <Link
                        to="/wishlist"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600"
                      >
                        <Heart className="w-4 h-4 text-slate-400" />
                        My Wishlist ({wishlistCount})
                      </Link>

                      <Link
                        to="/seller/dashboard"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-amber-800 bg-amber-50/60 hover:bg-amber-100/60"
                      >
                        <Store className="w-4 h-4 text-amber-600" />
                        Seller / Owner Console
                      </Link>

                      <Link
            to="/seller/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-amber-800 bg-amber-50"
          >
            <Store className="w-4 h-4 text-amber-600" />
            <span>Book Owner / Seller Hub</span>
          </Link>

          {isAdmin && (
                        <Link
                          to="/dashboard"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-xs font-semibold text-indigo-700 bg-indigo-50/60 hover:bg-indigo-100/60"
                        >
                          <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                          Admin Dashboard
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-slate-100 pt-1 mt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/users/login"
                  className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/users/signup"
                  className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition-all"
                >
                  Join Free
                </Link>
              </div>
            )}

            {/* Mobile menu toggle button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search input */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search books, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/wishlist"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>Wishlist</span>
            <span className="text-xs bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full">{wishlistCount}</span>
          </Link>
          <Link
            to="/user-cart"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>My Cart</span>
            <span className="text-xs bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
          </Link>

          <Link
            to="/seller/login"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-amber-800 bg-amber-50"
          >
            <Store className="w-4 h-4 text-amber-600" />
            <span>Book Owner / Seller Hub</span>
          </Link>

          {isAdmin && (
            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-bold text-indigo-600 bg-indigo-50"
            >
              Admin Dashboard
            </Link>
          )}

          {!user && (
            <div className="pt-3 border-t border-slate-100 flex gap-2">
              <Link
                to="/users/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-2 text-sm font-bold border border-slate-300 rounded-xl"
              >
                Sign In
              </Link>
              <Link
                to="/users/signup"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-2 text-sm font-bold text-white bg-indigo-600 rounded-xl"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
