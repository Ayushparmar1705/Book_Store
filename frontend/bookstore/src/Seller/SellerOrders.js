import React, { useState, useEffect } from 'react';
import { useSellerAuth } from './SellerAuthContext';
import { 
  ShoppingBag, Truck, CheckCircle2, Clock, 
  MapPin, Phone, Mail, RefreshCw
} from 'lucide-react';

export default function SellerOrders() {
  const { seller } = useSellerAuth();
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const loadOrders = async () => {
    if (!seller?.id) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:8080/seller/orders/${seller.id}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Error loading seller orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seller?.id]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`http://localhost:8080/seller/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: newStatus })
      });

      if (res.ok) {
        setStatusMessage(`Order #${orderId} marked as '${newStatus}'!`);
        setOrders(prev => prev.map(o => o.oid === orderId ? { ...o, order_status: newStatus } : o));
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (err) {
      console.error("Error updating order status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'All') return true;
    return o.order_status?.toLowerCase() === activeTab.toLowerCase();
  });

  const tabOptions = ['All', 'Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Title & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
            Reader Orders & Fulfillment
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage customer book orders, dispatch destinations, and fulfillment pipeline status.
          </p>
        </div>

        <button
          onClick={loadOrders}
          className="px-4 py-2 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-xs transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Orders</span>
        </button>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {tabOptions.map((tab) => {
          const count = tab === 'All' 
            ? orders.length 
            : orders.filter(o => o.order_status?.toLowerCase() === tab.toLowerCase()).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20'
                  : 'bg-white border border-slate-200/90 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span>{tab}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                activeTab === tab ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="py-20 text-center text-xs text-slate-400 animate-pulse">
          Loading reader orders...
        </div>
      ) : filteredOrders.length > 0 ? (
        <div className="space-y-5">
          {filteredOrders.map((order) => {
            const isDelivered = order.order_status === 'Delivered';
            const isShipped = order.order_status === 'Shipped';
            const isCancelled = order.order_status === 'Cancelled';

            return (
              <div 
                key={order.oid}
                className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-xs hover:shadow-md transition-all space-y-5"
              >
                {/* Order Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono font-black text-indigo-600 text-base">
                      #{order.oid}
                    </span>
                    <span className="text-xs text-slate-500">
                      Placed on {order.date ? new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200">
                      Payment: {order.payment_method || 'Stripe'} ({order.payment_status || 'Paid'})
                    </span>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-3">
                    <span className={`px-3.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                      isDelivered
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : isShipped
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        : isCancelled
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {isDelivered && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                      {isShipped && <Truck className="w-3.5 h-3.5 text-indigo-600" />}
                      {!isDelivered && !isShipped && !isCancelled && <Clock className="w-3.5 h-3.5 text-amber-600" />}
                      <span>{order.order_status || 'Processing'}</span>
                    </span>

                    <span className="text-base font-black font-mono text-slate-900">
                      ₹{order.seller_subtotal}
                    </span>
                  </div>
                </div>

                {/* Customer Details & Items Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left: Customer & Delivery Address */}
                  <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-100 space-y-2.5 text-xs">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Reader & Shipping Destination
                    </p>
                    <p className="font-bold text-slate-900 text-sm">
                      {order.firstname} {order.lastname}
                    </p>
                    <div className="flex items-start gap-2 text-slate-600 leading-relaxed">
                      <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{order.address}, {order.state}, {order.country} {order.blockno ? `(Apt ${order.blockno})` : ''}</span>
                    </div>
                    {order.email && (
                      <div className="flex items-center gap-2 text-slate-500">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{order.email}</span>
                      </div>
                    )}
                    {order.phono && (
                      <div className="flex items-center gap-2 text-slate-500">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{order.phono}</span>
                      </div>
                    )}
                  </div>

                  {/* Right: Ordered Books by this Seller */}
                  <div className="lg:col-span-7 space-y-3">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Fulfillment Items ({order.items?.length || 1})
                    </p>
                    <div className="space-y-2">
                      {order.items?.map((item, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/70 shadow-xs"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"}
                              alt={item.name}
                              className="w-10 h-13 object-cover rounded-lg shadow-xs border border-slate-100 shrink-0"
                              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"; }}
                            />
                            <div>
                              <p className="text-xs font-bold text-slate-900">{item.name}</p>
                              <p className="text-[11px] text-slate-500">Qty: {item.quantity} × ₹{item.price}</p>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-xs text-slate-900">
                            ₹{parseFloat(item.price || 0) * parseInt(item.quantity || 1, 10)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Quick Fulfillment Status Actions */}
                    <div className="pt-3 flex flex-wrap items-center justify-end gap-2">
                      <span className="text-xs text-slate-500 mr-2 font-medium">Update Status:</span>

                      <button
                        onClick={() => handleUpdateStatus(order.oid, 'Processing')}
                        disabled={updatingId === order.oid || order.order_status === 'Processing'}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold disabled:opacity-40 transition-colors"
                      >
                        Processing
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(order.oid, 'Shipped')}
                        disabled={updatingId === order.oid || order.order_status === 'Shipped'}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 disabled:opacity-40 transition-colors flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Mark Shipped</span>
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(order.oid, 'Delivered')}
                        disabled={updatingId === order.oid || order.order_status === 'Delivered'}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs disabled:opacity-40 transition-colors flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                        <span>Mark Delivered</span>
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-16 text-center space-y-3 shadow-xs">
          <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No Orders in this Category</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When readers purchase your published books, their orders and delivery addresses will appear here.
          </p>
        </div>
      )}

    </div>
  );
}
