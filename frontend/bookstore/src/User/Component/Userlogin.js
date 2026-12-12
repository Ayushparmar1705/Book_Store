import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, Lock, Mail, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react';

export default function Userlogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both email and password');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        login(data.token || data.tocken, data.user);
        if (data.user?.role === 'admin' || email === 'admin@gmail.com') {
          navigate('/dashboard');
        } else {
          navigate('/home');
        }
      } else {
        setError(data.message || 'Login failed. Please verify your credentials.');
      }
    } catch (err) {
      setError('Connection error with the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoUser = () => {
    setEmail('user@gmail.com');
    setPassword('user123');
    setError('');
  };

  const fillDemoAdmin = () => {
    setEmail('admin@gmail.com');
    setPassword('admin');
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-12">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* Left Side: Editorial Book Backdrop */}
        <div className="md:col-span-5 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <Link to="/home" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
                <BookOpen className="w-5 h-5 text-indigo-300" />
              </div>
              <span className="font-serif font-black text-xl tracking-tight">BookNest</span>
            </Link>

            <div className="pt-6">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Welcome Back</span>
              <h2 className="text-2xl sm:text-3xl font-black font-serif tracking-tight mt-1">
                Your Library Awaits.
              </h2>
              <p className="text-xs text-indigo-200 mt-2 leading-relaxed">
                Log in to access your saved wishlist, review tracking, personalized reading recommendations, and past invoices.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-indigo-700/60">
            <p className="text-[11px] text-indigo-300 italic">
              "A reader lives a thousand lives before he dies. The man who never reads lives only one."
            </p>
            <p className="text-[10px] text-indigo-400 font-semibold mt-1">— George R.R. Martin</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          
          <div className="mb-6">
            <h3 className="text-2xl font-black font-serif text-slate-900">Sign In to Your Account</h3>
            <p className="text-xs text-slate-500 mt-1">
              Don't have an account yet?{' '}
              <Link to="/users/signup" className="font-bold text-indigo-600 hover:underline">
                Create one free
              </Link>
            </p>
          </div>

          {/* Quick Demo Credentials Autofill */}
          <div className="mb-6 p-3 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-indigo-950 font-semibold">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Quick Test:</span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={fillDemoUser}
                className="text-[11px] font-bold bg-white px-2.5 py-1 rounded-lg text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors shadow-2xs"
              >
                Demo User
              </button>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="text-[11px] font-bold bg-slate-900 px-2.5 py-1 rounded-lg text-white hover:bg-slate-800 transition-colors shadow-2xs"
              >
                Demo Admin
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white text-slate-900"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <Link to="/forgotpassword" className="text-[11px] font-semibold text-indigo-600 hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:bg-white text-slate-900"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>
    </div>
  );
}
