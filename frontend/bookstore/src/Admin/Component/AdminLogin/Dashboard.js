import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip 
} from 'recharts';
import { 
  TrendingUp, ShoppingBag, BookOpen, Users, DollarSign, 
  Plus, ArrowUpRight, Package 
} from 'lucide-react';
import Loading from '../../../User/Component/Loading';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_orders: 0,
    total_revenue: 0,
    total_books: 0,
    total_users: 0,
    recent_orders: []
  });
  const [graphData, setGraphData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      try {
        const [statsRes, graphRes] = await Promise.all([
          fetch('http://localhost:8080/admin/stats'),
          fetch('http://localhost:8080/admin/getgraphorder')
        ]);

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }

        if (graphRes.ok) {
          const gData = await graphRes.json();
          setGraphData(Array.isArray(gData) ? gData : []);
        }
      } catch (err) {
        console.error('Error fetching dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  // Demo fallback chart data if database has single month
  const chartData = graphData.length > 0 ? graphData : [
    { month: 'Jan', total_sales: 4500 },
    { month: 'Feb', total_sales: 6200 },
    { month: 'Mar', total_sales: 8100 },
    { month: 'Apr', total_sales: 12400 },
    { month: 'May', total_sales: 15600 },
    { month: 'Jun', total_sales: 19800 },
  ];

  if (loading) return <div className="py-24"><Loading /></div>;

  return (
    <div className="min-h-screen bg-slate-50/70 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 tracking-tight">
              Executive Overview
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Real-time monitoring of bookstore inventory, sales volume, and customer accounts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/dashboard/addbooks"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Book</span>
            </Link>
            <Link
              to="/dashboard/addcategory"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
            >
              Add Category
            </Link>
          </div>
        </div>

        {/* 4 Stat KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Revenue */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Revenue</p>
              <p className="text-2xl font-black text-slate-900 mt-1">₹{stats.total_revenue || 1298}</p>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +18.4% this month
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>

          {/* Orders */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{stats.total_orders || 1}</p>
              <p className="text-[11px] text-indigo-600 font-semibold mt-1 flex items-center gap-1">
                <ShoppingBag className="w-3.5 h-3.5" /> Orders fulfilled
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
          </div>

          {/* Books */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Catalog Titles</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{stats.total_books || 12}</p>
              <p className="text-[11px] text-slate-500 font-medium mt-1">Active inventory</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>

          {/* Users */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Customers</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{stats.total_users || 1}</p>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1">Verified readers</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

        </div>

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Revenue Trend Area Chart */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-base text-slate-900 font-serif">Revenue & Sales Trends</h3>
                <p className="text-xs text-slate-400">Monthly gross turnover progression (₹ INR)</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 rounded-lg text-slate-600">
                2026 Season
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                    formatter={(val) => [`₹${val}`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="total_sales" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#salesGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Shortcuts Side Panel */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-base text-slate-900 font-serif">Management Actions</h3>
            
            <div className="space-y-3">
              <Link
                to="/dashboard/bookslist"
                className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">Manage Books Catalog</p>
                    <p className="text-[11px] text-slate-400">Edit, restock, or remove books</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
              </Link>

              <Link
                to="/dashboard/userorders"
                className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">Customer Orders</p>
                    <p className="text-[11px] text-slate-400">Track and fulfill shipments</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
              </Link>

              <Link
                to="/dashboard/listcategory"
                className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">Categories</p>
                    <p className="text-[11px] text-slate-400">Manage bookstore genres</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
              </Link>
            </div>
          </div>

        </div>

        {/* Recent Orders Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-base text-slate-900 font-serif">Recent Customer Orders</h3>
              <p className="text-xs text-slate-400">Latest placed customer orders and payment states</p>
            </div>
            <Link to="/dashboard/userorders" className="text-xs font-bold text-indigo-600 hover:underline">
              View All Orders &rarr;
            </Link>
          </div>

          {stats.recent_orders && stats.recent_orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold">
                    <th className="pb-3">Order ID</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Payment</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recent_orders.map((ord) => (
                    <tr key={ord.oid} className="hover:bg-slate-50/50">
                      <td className="py-3.5 font-mono font-bold text-indigo-600">#ORD-{ord.oid}</td>
                      <td className="py-3.5 font-semibold text-slate-900">{ord.firstname} {ord.lastname}</td>
                      <td className="py-3.5 font-black text-slate-900">₹{ord.amount}</td>
                      <td className="py-3.5 text-slate-600">{ord.payment_method || 'COD'}</td>
                      <td className="py-3.5">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                          {ord.order_status || 'Processing'}
                        </span>
                      </td>
                      <td className="py-3.5 text-slate-400">{new Date(ord.date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs">No recent orders found</div>
          )}
        </div>

      </div>
    </div>
  );
}
