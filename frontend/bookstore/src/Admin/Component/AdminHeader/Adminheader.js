import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { 
  LayoutDashboard, BookOpen, Layers, Users, ShoppingBag, 
  Store, LogOut, ChevronDown, Menu, X, ShieldCheck 
} from 'lucide-react';

export default function AdminHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [booksDropdown, setBooksDropdown] = useState(false);
  const [catDropdown, setCatDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('username');
    logout();
    navigate('/admin/login');
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Portal Badge */}
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-serif font-black text-white text-lg tracking-tight">
                Book<span className="text-indigo-400">Nest</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <ShieldCheck className="w-3 h-3 text-indigo-400" />
              <span>Admin Console</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/dashboard"
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                location.pathname === '/dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>

            {/* Books dropdown */}
            <div className="relative">
              <button
                onClick={() => setBooksDropdown(!booksDropdown)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Books</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {booksDropdown && (
                <div 
                  className="absolute left-0 mt-2 w-44 bg-slate-800 rounded-xl shadow-xl border border-slate-700 py-1 z-50"
                  onMouseLeave={() => setBooksDropdown(false)}
                >
                  <Link
                    to="/dashboard/addbooks"
                    onClick={() => setBooksDropdown(false)}
                    className="block px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-indigo-600 hover:text-white"
                  >
                    Add New Book
                  </Link>
                  <Link
                    to="/dashboard/bookslist"
                    onClick={() => setBooksDropdown(false)}
                    className="block px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-indigo-600 hover:text-white"
                  >
                    Manage Catalog
                  </Link>
                </div>
              )}
            </div>

            {/* Category dropdown */}
            <div className="relative">
              <button
                onClick={() => setCatDropdown(!catDropdown)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-1"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Categories</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {catDropdown && (
                <div 
                  className="absolute left-0 mt-2 w-44 bg-slate-800 rounded-xl shadow-xl border border-slate-700 py-1 z-50"
                  onMouseLeave={() => setCatDropdown(false)}
                >
                  <Link
                    to="/dashboard/addcategory"
                    onClick={() => setCatDropdown(false)}
                    className="block px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-indigo-600 hover:text-white"
                  >
                    Add Category
                  </Link>
                  <Link
                    to="/dashboard/listcategory"
                    onClick={() => setCatDropdown(false)}
                    className="block px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-indigo-600 hover:text-white"
                  >
                    Manage Categories
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/dashboard/userorders"
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                location.pathname === '/dashboard/userorders' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Orders</span>
            </Link>

            <Link
              to="/admin/all-users"
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                location.pathname === '/admin/all-users' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Users</span>
            </Link>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            <Link
              to="/home"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 transition-colors"
            >
              <Store className="w-3.5 h-3.5" />
              <span>Visit Store</span>
            </Link>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800 p-4 space-y-2 text-sm">
          <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            Dashboard
          </Link>
          <Link to="/dashboard/bookslist" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            Manage Books
          </Link>
          <Link to="/dashboard/addbooks" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            Add Book
          </Link>
          <Link to="/dashboard/listcategory" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            Categories
          </Link>
          <Link to="/dashboard/userorders" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            Manage Orders
          </Link>
          <Link to="/admin/all-users" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg">
            Manage Users
          </Link>
          <Link to="/home" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-indigo-400 hover:bg-slate-800 rounded-lg font-bold">
            Visit Storefront &rarr;
          </Link>
        </div>
      )}
    </header>
  );
}
