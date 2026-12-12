import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Package } from 'lucide-react';
import Loading from './Loading';

export default function OrderHistory() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      if (!user?.id) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`http://localhost:8080/order-history/${user.id}`);
        if (res.ok) {
          const data = await res.json();
          setOrders(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Error fetching order history:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [user]);

  if (loading) return <div className="py-24"><Loading /></div>;

  return (
    <div className="min-h-screen bg-slate-50/60 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-black font-serif text-slate-900 tracking-tight">
            My Order History
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track past and in-transit book shipments and view digital purchase receipts.
          </p>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => {
              let parsedItems = [];
              try {
                parsedItems = typeof order.items === 'string' ? JSON.parse(order.items) : (order.items || []);
              } catch (e) {
                parsedItems = [];
              }

              const statusColor = 
                order.order_status === 'Delivered' 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : order.order_status === 'Shipped'
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200';

              return (
                <div key={order.oid} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
                  {/* Top Bar of Order */}
                  <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-100 gap-4 text-xs">
                    <div className="flex items-center gap-4">
                      <div>
                        <span className="text-slate-400 block font-medium">Order ID</span>
                        <span className="font-mono font-bold text-slate-900 mt-0.5 block">#ORD-{order.oid}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Order Date</span>
                        <span className="font-bold text-slate-900 mt-0.5 block">
                          {new Date(order.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Payment</span>
                        <span className="font-bold text-slate-900 mt-0.5 block">{order.payment_method || 'COD'}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColor}`}>
                        {order.order_status || 'Processing'}
                      </span>
                      <span className="text-base font-black text-slate-900">
                        ₹{order.amount}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="py-4 divide-y divide-slate-100">
                    {parsedItems.map((item, idx) => (
                      <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"}
                            alt={item.name}
                            className="w-10 h-14 object-cover rounded-lg bg-slate-100"
                            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=100&q=80"; }}
                          />
                          <div>
                            <p className="text-xs font-bold text-slate-900">{item.name}</p>
                            <p className="text-[11px] text-slate-500">Qty: {item.quantity || 1} · ₹{item.price} each</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-900">
                          ₹{(item.quantity || 1) * item.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Address snippet */}
                  <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between items-center">
                    <span>Delivered to: {order.firstname} {order.lastname}, {order.address}</span>
                    <span className="font-medium text-indigo-600">Standard Delivery</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/80">
            <Package className="w-14 h-14 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No Orders Placed Yet</h3>
            <p className="text-xs text-slate-400 mt-1 mb-6">When you place orders, they will show up here with live status tracking.</p>
            <Link to="/shop" className="px-6 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl shadow-xs">
              Start Shopping
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

