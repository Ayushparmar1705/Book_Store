import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSellerAuth } from './SellerAuthContext';
import { 
  Store, Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck, 
  Sparkles, CheckCircle2, AlertCircle 
} from 'lucide-react';

export default function SellerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { loginSeller } = useSellerAuth();
  const navigate = useNavigate();

  const handleFillDemo = () => {
    setEmail('seller@booknest.com');
    setPassword('seller123');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please provide both your registered email address and password.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/seller/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please check your credentials.');
      }

      // Save auth state
      loginSeller(data.seller, data.token);
      navigate('/seller/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      
      {/* Subtle background ambient gradients */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none"></div>

      <div className="w-full max-w-5xl bg-white border border-slate-200/90 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* Left Side: Brand & Executive Perks Showcase */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0B1120] via-slate-900 to-indigo-950 p-8 sm:p-10 text-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black font-serif tracking-tight">
                  Book<span className="text-indigo-400">Nest</span>
                </span>
                <span className="text-[10px] block font-bold uppercase tracking-wider text-indigo-300/80 -mt-1">
                  Publisher Console
                </span>
              </div>
            </Link>

            <div className="mt-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Verified Publisher Network
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-serif tracking-tight text-white leading-snug">
                Power Your Literary Business with Full Autonomy
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                Publish titles instantly, fulfill reader orders, launch high-impact dynamic advertisements on the storefront, and manage weekly payouts.
              </p>
            </div>

            <div className="mt-8 space-y-3.5 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>92% Revenue Share with Direct Bank & UPI Settlements</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Dynamic Home Page Advertisement Creator</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Real-Time Catalog Stock & Order Fulfillment</span>
              </div>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Official Independent Publisher Portal</span>
            <Link to="/" className="text-indigo-400 hover:text-indigo-300 font-semibold">
              Visit Store &rarr;
            </Link>
          </div>
        </div>

        {/* Right Side: Owner Login Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-white">
          
          <div className="max-w-md mx-auto w-full space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 tracking-tight">
                Sign In to Seller Portal
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter your publisher credentials to access your inventory and sales.
              </p>
            </div>

            {/* Quick 1-Click Demo Fill Button */}
            <div className="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2 text-xs text-indigo-900">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <p className="font-bold">Fast Evaluation Access</p>
                  <p className="text-[11px] text-indigo-700/80">seller@booknest.com · seller123</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shrink-0 shadow-xs"
              >
                Fill Demo
              </button>
            </div>

            {error && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Registered Publisher Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. seller@booknest.com"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 pl-10 pr-4 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Password
                  </label>
                  <span className="text-[11px] text-indigo-600 hover:underline cursor-pointer font-medium">
                    Forgot password?
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your seller password"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 pl-10 pr-10 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:bg-white focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Authenticating Publisher Account...</span>
                ) : (
                  <>
                    <span>Enter Seller Console</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 text-center space-y-2">
              <p className="text-xs text-slate-500">
                Don't have a registered book store?{' '}
                <Link to="/seller/register" className="font-bold text-indigo-600 hover:underline">
                  Register as Book Owner
                </Link>
              </p>
              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400">
                <Link to="/users/login" className="hover:text-slate-600">Customer Login</Link>
                <span>•</span>
                <Link to="/admin/login" className="hover:text-slate-600">Platform Admin</Link>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
