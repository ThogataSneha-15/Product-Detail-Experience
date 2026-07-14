import { Link } from 'react-router-dom';
import { Mail, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="bg-neutral-900 text-neutral-400 mt-20 border-t border-neutral-800">
      
      {/* Service Highlights Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-neutral-800 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-neutral-800 text-indigo-400 rounded-xl">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-1">Free Expedited Shipping</h4>
            <p className="text-xs text-neutral-500">On all local orders above ₹4,000. Arrives in 2-3 business days.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-neutral-800 text-indigo-400 rounded-xl">
            <RotateCcw className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-1">30-Day Hassle-Free Returns</h4>
            <p className="text-xs text-neutral-500">Return unused items within 30 days for an instant, full refund.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-3 bg-neutral-800 text-indigo-400 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-1">100% Secure Payments</h4>
            <p className="text-xs text-neutral-500">All payment data is encrypted and backed by absolute bank-grade safety.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div className="space-y-4">
          <Link to="/product/1" className="font-display text-2xl font-extrabold tracking-wider text-white">
            AURA
          </Link>
          <p className="text-sm text-neutral-500">
            Designing a premium modern shopping experience curated for elegance and accessibility. Discover the best product parameters.
          </p>
          <div className="flex space-x-3">
            <a href="#" className="p-2 bg-neutral-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-all text-neutral-400" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="p-2 bg-neutral-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-all text-neutral-400" aria-label="Twitter">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="p-2 bg-neutral-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-all text-neutral-400" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" className="p-2 bg-neutral-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-all text-neutral-400" aria-label="Github">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
          </div>
        </div>

        {/* Categories Shop */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop Categories</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/product/1" className="hover:text-white transition-colors">Beauty Products</Link></li>
            <li><Link to="/product/10" className="hover:text-white transition-colors">Luxury Fragrances</Link></li>
            <li><Link to="/product/15" className="hover:text-white transition-colors">Premium Furniture</Link></li>
            <li><Link to="/product/25" className="hover:text-white transition-colors">Daily Groceries</Link></li>
          </ul>
        </div>

        {/* Customer Help */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Customer Support</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Track Orders</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Information</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ & Help Center</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Stay Connected</h4>
          <p className="text-sm text-neutral-500">Subscribe to receive exclusive offers, design updates, and brand news.</p>
          <form onSubmit={handleSubscribe} className="relative flex">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full bg-neutral-800 border border-neutral-700 text-white pl-4 pr-10 py-2.5 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 p-1 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-colors"
              aria-label="Submit newsletter subscribe"
            >
              <Mail className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom copyright */}
      <div className="bg-neutral-950 py-6 border-t border-neutral-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p className="text-neutral-600">&copy; {new Date().getFullYear()} AURA Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies Settings</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
