import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Send, ShieldCheck, Truck, RefreshCw, Award } from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-slate-800/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/50">
            <Truck className="w-8 h-8 text-indigo-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">Free Express Shipping</p>
              <p className="text-xs text-slate-400">On all orders above ₹499</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/50">
            <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">100% Authentic Books</p>
              <p className="text-xs text-slate-400">Directly from top publishers</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/50">
            <RefreshCw className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">Easy 7-Day Returns</p>
              <p className="text-xs text-slate-400">Hassle-free replacement policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-800/50">
            <Award className="w-8 h-8 text-rose-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">Award-Winning Service</p>
              <p className="text-xs text-slate-400">24/7 dedicated customer care</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/home" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black font-serif tracking-tight text-white">
                Book<span className="text-indigo-400">Nest</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Curating minds, inspiring souls. Discover millions of titles spanning bestselling fiction, engineering, personal mastery, philosophy, and timeless classics.
            </p>
            <div className="space-y-2 text-sm text-slate-400 pt-2">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>104 Literature Avenue, Knowledge Park, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>+91 (800) 234-5678</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>support@booknest.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/home" className="hover:text-indigo-400 transition-colors">Home Page</Link></li>
              <li><Link to="/shop" className="hover:text-indigo-400 transition-colors">Explore All Books</Link></li>
              <li><Link to="/shop?sort=rating" className="hover:text-indigo-400 transition-colors">Best Rated Titles</Link></li>
              <li><Link to="/wishlist" className="hover:text-indigo-400 transition-colors">My Wishlist</Link></li>
              <li><Link to="/orders" className="hover:text-indigo-400 transition-colors">Track Orders</Link></li>
            </ul>
          </div>

          {/* Genres / Categories */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Popular Genres</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/shop?category=Fiction" className="hover:text-indigo-400 transition-colors">Fiction & Literature</Link></li>
              <li><Link to="/shop?category=Technology%20%26%20Coding" className="hover:text-indigo-400 transition-colors">Technology & Coding</Link></li>
              <li><Link to="/shop?category=Business%20%26%20Finance" className="hover:text-indigo-400 transition-colors">Business & Wealth</Link></li>
              <li><Link to="/shop?category=Self-Help%20%26%20Mindset" className="hover:text-indigo-400 transition-colors">Personal Growth</Link></li>
              <li><Link to="/shop?category=Science%20%26%20Space" className="hover:text-indigo-400 transition-colors">Science & Discovery</Link></li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Stay in the Loop</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to receive weekly curated reading lists, author spotlights, and secret flash discount codes.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2.5 text-xs bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-400 font-medium animate-fadeIn">
                  🎉 Thank you for subscribing! Check your inbox soon.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} BookNest Inc. All rights reserved. Crafted for book enthusiasts.</p>
          <div className="flex items-center gap-6">
            <Link to="/shop" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/shop" className="hover:text-slate-400">Terms of Service</Link>
            <Link to="/admin" className="text-slate-400 hover:text-indigo-400 font-medium">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
