import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSellerAuth } from './SellerAuthContext';
import {
  LayoutDashboard, BookOpen, PlusCircle, ShoppingBag,
  Sparkles, Wallet, Settings, LogOut, ExternalLink,
  Menu, X, ShieldCheck, ChevronRight, Store, Star
} from 'lucide-react';

export default function SellerLayout({ children }) {
  const { seller, logoutSeller } = useSellerAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleLogout = () => {
    logoutSeller();
    navigate('/seller/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/seller/dashboard', icon: LayoutDashboard },
    { name: 'Book Inventory', path: '/seller/books', icon: BookOpen },
    { name: 'Publish Book', path: '/seller/add-book', icon: PlusCircle },
    { name: 'Orders & Fulfillment', path: '/seller/orders', icon: ShoppingBag, badge: 'Live' },
    { name: 'Promotions & Ads', path: '/seller/promotions', icon: Sparkles, badge: 'Dynamic' },
    { name: 'Earnings & Payouts', path: '/seller/earnings', icon: Wallet },
    { name: 'Store Profile', path: '/seller/profile', icon: Settings },
  ];

  const currentTitle = navItems.find(i => location.pathname === i.path)?.name || 
    (location.pathname.includes('edit-book') ? 'Edit Book' : 'Seller Hub');

  return (
    <div className="min-h-screen bg-slate-50/70 flex text-slate-800 font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* =====================================================================
          SIDEBAR NAVIGATION (Desktop & Mobile Drawer)
         ===================================================================== */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#0B1120] text-slate-200 border-r border-slate-800/90 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand & Portal Label */}
          <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
            <Link to="/seller/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-violet-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-black font-serif text-white tracking-tight leading-none flex items-center gap-1">
                  <span>Book</span>
                  <span className="text-indigo-400">Nest</span>
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300/80 block mt-1">
                  Publisher Console
                </span>
              </div>
            </Link>

            <button 
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current Active Store Card */}
          <div className="p-3.5 mx-4 my-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-inner">
            <div className="flex items-center gap-3">
              <img
                src={seller?.store_logo || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=150&q=80"}
                alt={seller?.store_name || "Store"}
                className="w-10 h-10 rounded-xl object-cover border border-indigo-400/30"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=150&q=80"; }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold text-white truncate">
                    {seller?.store_name || 'Apex Scholastic Books'}
                  </h3>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-slate-400 truncate">
                    {seller?.owner_name || 'Verified Publisher'}
                  </span>
                  <span className="flex items-center text-[10px] font-bold text-amber-300 bg-amber-400/10 px-1.5 py-0.2 rounded">
                    <Star className="w-2.5 h-2.5 fill-amber-400 mr-0.5 text-amber-400" />
                    {seller?.rating || '4.9'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Nav Items List */}
          <nav className="px-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold shadow-md shadow-indigo-600/25'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md ${
                      isActive 
                        ? 'bg-white text-indigo-900' 
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800/80 space-y-2">
          {/* Switch to customer store */}
          <Link
            to="/"
            className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <ExternalLink className="w-4 h-4 text-indigo-400" />
              <span>Customer Storefront</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          </Link>

          {/* Sign Out */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Owner</span>
          </button>
        </div>
      </aside>

      {/* =====================================================================
          MAIN CONTENT AREA & TOPBAR
         ===================================================================== */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72 bg-slate-50/70">
        
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between shadow-xs">
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Seller Console</span>
                <span>/</span>
                <span className="font-semibold text-slate-900">{currentTitle}</span>
              </div>
            </div>
          </div>

          {/* Right Action Icons & Balance Widget */}
          <div className="flex items-center gap-3">
            
            {/* Quick Balance Pill */}
            <Link
              to="/seller/earnings"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-100/80 transition-all shadow-xs"
              title="Available Seller Balance"
            >
              <Wallet className="w-3.5 h-3.5 text-emerald-600" />
              <span>₹{parseFloat(seller?.balance || 14850).toLocaleString('en-IN')}</span>
            </Link>

            {/* Quick Publish CTA */}
            <Link
              to="/seller/add-book"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm shadow-indigo-600/20 transition-all hover:scale-105 active:scale-95"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Publish Book</span>
            </Link>

            {/* Profile Avatar */}
            <Link
              to="/seller/profile"
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                {seller?.store_name ? seller.store_name[0].toUpperCase() : 'S'}
              </div>
            </Link>

          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>

    </div>
  );
}
