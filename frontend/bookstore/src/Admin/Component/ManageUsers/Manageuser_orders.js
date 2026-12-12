import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import Loading from '../../../User/Component/Loading';

export default function Manageuser_orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8080/admin/getallorders');
      if (res.ok) {
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:8080/admin/update-order-status/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: newStatus })
      });
      if (res.ok) {
        setOrders(orders.map(o => o.oid === orderId ? { ...o, order_status: newStatus } : o));
      }
    } catch (err) {
      console.error('Status update error:', err);
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (filterStatus !== 'All' && (o.order_status || 'Processing') !== filterStatus) {
      return false;
    }
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchName = `${o.firstname} ${o.lastname}`.toLowerCase().includes(term);
      const matchEmail = o.email?.toLowerCase().includes(term);
      const matchId = String(o.oid).includes(term);
      return matchName || matchEmail || matchId;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50/70 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
              Customer Orders Management
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Review placed orders, view ordered titles, and update fulfillment statuses.
            </p>
          </div>
        </div>

        {/* Filters bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search by order ID, customer name, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                  filterStatus === status 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          {loading ? (
            <div className="py-20"><Loading /></div>
          ) : filteredOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-6">Order</th>
                    <th className="py-3.5 px-4">Customer Details</th>
                    <th className="py-3.5 px-4">Purchased Items</th>
                    <th className="py-3.5 px-4">Total</th>
                    <th className="py-3.5 px-4">Fulfillment Status</th>
                    <th className="py-3.5 px-6 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.map((ord) => {
                    let items = [];
                    try {
                      items = typeof ord.items === 'string' ? JSON.parse(ord.items) : (ord.items || []);
                    } catch (e) {
                      items = [];
                    }

                    return (
                      <tr key={ord.oid} className="hover:bg-slate-50/50 transition-colors">
                        
                        {/* Order ID & Payment */}
                        <td className="py-4 px-6 align-top">
                          <span className="font-mono font-black text-indigo-600 block">#ORD-{ord.oid}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{ord.payment_method || 'COD'}</span>
                        </td>

                        {/* Customer */}
                        <td className="py-4 px-4 align-top">
                          <p className="font-bold text-slate-900">{ord.firstname} {ord.lastname}</p>
                          <p className="text-[11px] text-slate-500">{ord.email}</p>
                          {ord.phono && <p className="text-[10px] text-slate-400">{ord.phono}</p>}
                          <p className="text-[10px] text-slate-400 mt-1 truncate max-w-xs">{ord.address}, {ord.state}</p>
                        </td>

                        {/* Items */}
                        <td className="py-4 px-4 align-top">
                          <div className="space-y-1 max-w-xs">
                            {items.map((it, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <span className="font-semibold text-slate-800 truncate">{it.name}</span>
                                <span className="text-[10px] text-slate-400 font-bold">×{it.quantity || 1}</span>
                              </div>
                            ))}
                          </div>
                        </td>

                        {/* Total */}
                        <td className="py-4 px-4 align-top font-black text-slate-900">
                          ₹{ord.amount}
                        </td>

                        {/* Status Dropdown */}
                        <td className="py-4 px-4 align-top">
                          <select
                            value={ord.order_status || 'Processing'}
                            onChange={(e) => handleStatusChange(ord.oid, e.target.value)}
                            className={`text-[11px] font-bold rounded-xl px-2.5 py-1.5 border focus:outline-none ${
                              ord.order_status === 'Delivered'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                : ord.order_status === 'Shipped'
                                ? 'bg-blue-50 text-blue-800 border-blue-300'
                                : ord.order_status === 'Cancelled'
                                ? 'bg-rose-50 text-rose-800 border-rose-300'
                                : 'bg-amber-50 text-amber-800 border-amber-300'
                            }`}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                        {/* Date */}
                        <td className="py-4 px-6 align-top text-right text-slate-400 font-medium">
                          {new Date(ord.date).toLocaleDateString()}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-400 text-xs">
              No orders found matching criteria
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
