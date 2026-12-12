import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSellerAuth } from './SellerAuthContext';
import { 
  TrendingUp, BookOpen, ShoppingBag, AlertTriangle, 
  PlusCircle, Sparkles, Wallet, ArrowRight, ShieldCheck, 
  CheckCircle2, Clock, Star, ArrowUpRight
} from 'lucide-react';

export default function SellerDashboard() {
  const { seller } = useSellerAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      if (!seller?.id) return;
      try {
        const res = await fetch(`http://localhost:8080/seller/stats/${seller.id}`);
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error("Error loading seller stats:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [seller?.id]);

  const maxSale = stats?.sales_chart?.length 
    ? Math.max(...stats.sales_chart.map(s => s.sales), 1000)
    : 10000;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* 1. Executive Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-indigo-950/40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified Publisher Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-white tracking-tight">
              Welcome back, {seller?.owner_name || 'Store Owner'}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-light leading-relaxed">
              Real-time storefront performance, inventory alerts, and reader order fulfillments for <strong className="text-amber-300">{seller?.store_name}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/seller/add-book"
              className="px-6 py-3 rounded-2xl bg-white text-slate-950 hover:bg-indigo-50 font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-indigo-600" />
              <span>Publish New Title</span>
            </Link>
            <Link
              to="/seller/promotions"
              className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Launch Home Ad</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Executive KPI Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Revenue */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gross Sales</span>
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl sm:text-3xl font-black text-slate-900 font-serif">
              ₹{Number(stats?.total_revenue || 0).toLocaleString('en-IN')}
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                <ArrowUpRight className="w-3 h-3" /> +18.4%
              </span>
              <span className="text-[11px] text-slate-400">vs last month</span>
            </div>
          </div>
        </div>

        {/* Units Sold */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Units Sold</span>
            <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl sm:text-3xl font-black text-slate-900 font-serif">
              {stats?.units_sold || 0}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Across all reader orders
            </p>
          </div>
        </div>

        {/* Active Catalog Titles */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Titles</span>
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl sm:text-3xl font-black text-slate-900 font-serif">
              {stats?.total_books || 0}
            </p>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-bold text-amber-700 bg-amber-50/80 px-2 py-0.5 rounded-full border border-amber-200/60 w-fit">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{stats?.avg_rating || '4.9'} Store Rating</span>
            </div>
          </div>
        </div>

        {/* Pending Fulfillments */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fulfillments</span>
            <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl sm:text-3xl font-black text-slate-900 font-serif">
              {stats?.pending_fulfillments || 0}
            </p>
            <p className="text-xs text-amber-600 font-medium mt-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              <span>Awaiting shipment</span>
            </p>
          </div>
        </div>

      </div>

      {/* 3. Restock Alerts Notice (if any low/out of stock items) */}
      {(Number(stats?.low_stock) > 0 || Number(stats?.out_of_stock) > 0) && (
        <div className="p-4 sm:p-5 rounded-3xl bg-amber-50 border border-amber-200/90 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-amber-950">Inventory Restock Reminder</p>
              <p className="text-amber-800/80 mt-0.5">
                You currently have {stats?.low_stock || 0} title(s) low on inventory and {stats?.out_of_stock || 0} title(s) completely out of stock.
              </p>
            </div>
          </div>
          <Link
            to="/seller/books"
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors self-start sm:self-auto shrink-0"
          >
            Manage Inventory &rarr;
          </Link>
        </div>
      )}

      {/* 4. Sales Performance Breakdown & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sales Visual Bar Graph */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">Monthly Sales Revenue</h3>
              <p className="text-xs text-slate-500 mt-0.5">Net revenue earned from reader orders</p>
            </div>
            <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-xl">
              Live Feed
            </span>
          </div>

          <div className="pt-4">
            <div className="flex items-end justify-between gap-3 sm:gap-6 h-52 sm:h-60 border-b border-slate-100 pb-3">
              {stats?.sales_chart?.map((item, index) => {
                const heightPercent = Math.max(Math.round((item.sales / maxSale) * 100), 12);
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[11px] font-mono font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      ₹{item.sales}
                    </span>
                    <div 
                      style={{ height: `${heightPercent}%` }}
                      className="w-full max-w-[48px] bg-gradient-to-t from-indigo-600 to-indigo-400 group-hover:from-indigo-500 group-hover:to-indigo-300 rounded-t-2xl group-hover:scale-105 transition-all shadow-sm shadow-indigo-600/10"
                    />
                    <span className="text-xs font-semibold text-slate-600 mt-1">
                      {item.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions Shortcuts */}
        <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">Store Workflows</h3>
            <p className="text-xs text-slate-500 mt-0.5">Frequently accessed publisher tools</p>
          </div>

          <div className="space-y-3">
            <Link
              to="/seller/add-book"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/70 text-xs font-semibold text-slate-800 hover:text-indigo-900 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <PlusCircle className="w-4 h-4" />
                </div>
                <span>Publish New Book Listing</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              to="/seller/promotions"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-amber-50/70 border border-slate-200/70 text-xs font-semibold text-slate-800 hover:text-amber-900 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span>Create Home Dynamic Ad</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              to="/seller/orders"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/70 text-xs font-semibold text-slate-800 hover:text-emerald-900 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span>Fulfill Reader Orders</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link
              to="/seller/earnings"
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-purple-50/70 border border-slate-200/70 text-xs font-semibold text-slate-800 hover:text-purple-900 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </div>
                <span>View Payouts & Balance</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
            </Link>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Weekly direct disbursements linked to {seller?.bank_name || 'HDFC Bank'}.</span>
          </div>
        </div>

      </div>

      {/* 5. Recent Orders Table */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">Recent Reader Orders</h3>
            <p className="text-xs text-slate-500 mt-0.5">Latest purchases containing your listed titles</p>
          </div>
          <Link
            to="/seller/orders"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400 animate-pulse">
            Loading order records...
          </div>
        ) : stats?.recent_orders?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-4 rounded-l-2xl">Order ID</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Your Revenue</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Fulfillment Status</th>
                  <th className="py-3.5 px-4 text-right rounded-r-2xl">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {stats.recent_orders.map((order) => (
                  <tr key={order.oid} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-indigo-600">
                      #{order.oid}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 font-bold text-[11px] flex items-center justify-center">
                          {order.customer_name ? order.customer_name[0].toUpperCase() : 'U'}
                        </div>
                        <span className="font-semibold text-slate-900">{order.customer_name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-500">
                      {order.date ? new Date(order.date).toLocaleDateString() : 'Today'}
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-slate-900">
                      ₹{order.seller_subtotal}
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                        {order.payment_status || 'Paid'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                        order.order_status === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : order.order_status === 'Shipped'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : order.order_status === 'Cancelled'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          order.order_status === 'Delivered' ? 'bg-emerald-500' :
                          order.order_status === 'Shipped' ? 'bg-indigo-500' :
                          order.order_status === 'Cancelled' ? 'bg-rose-500' : 'bg-amber-500'
                        }`}></span>
                        <span>{order.order_status || 'Processing'}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        to="/seller/orders"
                        className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 font-bold text-xs transition-colors"
                      >
                        Fulfill &rarr;
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400">
            <ShoppingBag className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-xs">No orders placed yet for your published titles.</p>
          </div>
        )}
      </div>

    </div>
  );
}
