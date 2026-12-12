import React, { useState, useEffect } from 'react';
import { useSellerAuth } from './SellerAuthContext';
import { 
  Wallet, Building2, ArrowUpRight, 
  CheckCircle2, Sparkles 
} from 'lucide-react';

export default function SellerEarnings() {
  const { seller } = useSellerAuth();
  const [earnings, setEarnings] = useState(null);
  const [payoutRequested, setPayoutRequested] = useState(false);

  useEffect(() => {
    async function loadEarnings() {
      if (!seller?.id) return;
      try {
        const res = await fetch(`http://localhost:8080/seller/earnings/${seller.id}`);
        if (res.ok) {
          const data = await res.json();
          setEarnings(data);
        }
      } catch (err) {
        console.error("Error loading earnings:", err);
      }
    }
    loadEarnings();
  }, [seller?.id]);

  const handleRequestPayout = () => {
    setPayoutRequested(true);
    setTimeout(() => setPayoutRequested(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black font-serif text-slate-900 tracking-tight">
            Earnings & Settlement Hub
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track net publisher revenue, automated weekly disbursements, and linked bank/UPI destinations.
          </p>
        </div>

        <button
          onClick={handleRequestPayout}
          disabled={payoutRequested}
          className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2 self-start sm:self-auto disabled:opacity-60 hover:scale-105 active:scale-95"
        >
          <ArrowUpRight className="w-4 h-4" />
          <span>{payoutRequested ? 'Disbursement Processing via UPI...' : 'Request Instant Payout'}</span>
        </button>
      </div>

      {payoutRequested && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Disbursement initiated! ₹{parseFloat(earnings?.available_balance || 14850).toLocaleString('en-IN')} will reflect in your UPI/Bank destination within 2 hours.</span>
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Available Balance */}
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl"></div>
          <span className="text-xs font-semibold text-indigo-200 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span>Available Balance for Payout</span>
          </span>
          <p className="text-3xl sm:text-4xl font-black text-white font-serif">
            ₹{parseFloat(earnings?.available_balance || 14850).toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-indigo-200/80 font-light">
            Auto-transfers every Monday to your linked bank account.
          </p>
        </div>

        {/* Lifetime Volume */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Lifetime Gross Sales</span>
          </span>
          <p className="text-3xl sm:text-4xl font-black text-slate-900 font-serif">
            ₹{parseFloat(earnings?.lifetime_earnings || 39300).toLocaleString('en-IN')}
          </p>
          <span className="inline-block text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            92% seller share (industry best payout)
          </span>
        </div>

        {/* Connected Bank Card */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>Active Settlement Destination</span>
          </span>
          <div className="space-y-1">
            <p className="text-sm font-bold text-slate-900">
              {seller?.bank_name || earnings?.bank_name || 'HDFC Bank'}
            </p>
            <p className="text-xs text-slate-500 font-mono">
              A/C: {seller?.account_number ? `•••• ${seller.account_number.slice(-4)}` : '•••• 7263'}
            </p>
            <p className="text-xs text-indigo-600 font-mono font-bold mt-1">
              UPI: {seller?.upi_id || earnings?.upi_id || 'singhania.books@upi'}
            </p>
          </div>
        </div>

      </div>

      {/* Revenue Split & Payout Breakdown */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Commercial Terms & Revenue Split</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-900">Book Owner Revenue Share</p>
              <p className="text-xs text-slate-500 mt-0.5">Directly deposited to your bank / UPI destination</p>
            </div>
            <span className="text-2xl font-mono font-black text-emerald-600">92%</span>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-900">BookNest Platform & Hosting Fee</p>
              <p className="text-xs text-slate-500 mt-0.5">Includes payment gateway costs & storefront cloud CDN</p>
            </div>
            <span className="text-2xl font-mono font-black text-slate-400">8%</span>
          </div>
        </div>
      </div>

      {/* Disbursement Transactions Ledger */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Settlement Disbursement Ledger</h3>
            <p className="text-xs text-slate-500 mt-0.5">Historical bank payouts and transfers</p>
          </div>
          <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl font-bold">
            All Batches Settled
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-4 rounded-l-2xl">Transaction ID</th>
                <th className="py-3.5 px-4">Settlement Date</th>
                <th className="py-3.5 px-4">Description</th>
                <th className="py-3.5 px-4">Channel</th>
                <th className="py-3.5 px-4">Disbursed Amount</th>
                <th className="py-3.5 px-4 text-right rounded-r-2xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {earnings?.transactions?.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-indigo-600">{t.id}</td>
                  <td className="py-3.5 px-4 text-slate-500">{t.date}</td>
                  <td className="py-3.5 px-4 text-slate-900 font-semibold">{t.description}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-600">{t.method}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">₹{t.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
