import React from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  CheckCircle2, Package, Printer, 
  MapPin, ShoppingBag 
} from 'lucide-react';

export default function Sucesspayment() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const passedState = location.state || {};
  const sessionId = searchParams.get('session_id');
  const amountFromQuery = searchParams.get('amount');

  const orderId = passedState.orderId || (sessionId ? `STRIPE-${sessionId.slice(0, 10)}` : 'ORD-984312');
  const orderAmount = passedState.amount || amountFromQuery || 1298;
  const customer = passedState.customer || {
    firstname: user?.firstname || 'Valued',
    lastname: user?.lastname || 'Customer',
    email: user?.email || 'customer@booknest.com',
    address: 'Delivery address confirmed on file',
    city: 'India'
  };

  return (
    <div className="min-h-screen bg-slate-50/60 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Success Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm text-center">
          
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
            Payment & Order Confirmed
          </span>

          <h1 className="text-3xl font-black font-serif text-slate-900 tracking-tight mt-3">
            Thank You for Your Order!
          </h1>

          <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
            We have received your order. A confirmation email and tracking details have been sent to <strong>{customer.email}</strong>.
          </p>

          {/* Order Snapshot Box */}
          <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100 text-left grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Order Number</span>
              <span className="font-mono font-bold text-slate-900 mt-0.5 block truncate">{orderId}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Total Paid</span>
              <span className="font-bold text-slate-900 mt-0.5 block">₹{orderAmount}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Status</span>
              <span className="font-bold text-emerald-600 mt-0.5 block">Processing</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Est. Delivery</span>
              <span className="font-bold text-slate-900 mt-0.5 block">2-4 Business Days</span>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="mt-6 p-4 rounded-xl border border-slate-100 text-left text-xs flex items-start gap-3">
            <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900">
                Delivering to: {customer.firstname} {customer.lastname}
              </p>
              <p className="text-slate-500 mt-0.5">
                {customer.address}, {customer.city}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-100">
            <Link
              to="/orders"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <Package className="w-4 h-4" />
              <span>Track in My Orders</span>
            </Link>

            <Link
              to="/shop"
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Link>

            <button
              onClick={() => window.print()}
              className="px-4 py-3 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
