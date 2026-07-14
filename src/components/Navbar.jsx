import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Trash2, Plus, Minus, ChevronDown, Check, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { searchProducts } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  { name: 'Beauty', slug: 'beauty', id: 1 },
  { name: 'Fragrances', slug: 'fragrances', id: 10 },
  { name: 'Furniture', slug: 'furniture', id: 15 },
  { name: 'Groceries', slug: 'groceries', id: 25 }
];

export default function Navbar() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartCount, cartTotal } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  const navigate = useNavigate();
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const categoryMenuRef = useRef(null);

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle live search suggestions
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const delayDebounceFn = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const results = await searchProducts(searchQuery);
        setSuggestions(results.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSuggestionClick = (productId) => {
    setSearchQuery('');
    setSuggestions([]);
    setIsSearchFocused(false);
    navigate(`/product/${productId}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSuggestionClick(suggestions[0].id);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-neutral-200/80 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/product/1" className="font-display text-2xl font-extrabold tracking-wider bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent hover:opacity-90 transition-opacity">
                AURA
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1">
              <div className="relative" ref={categoryMenuRef}>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-neutral-700 hover:text-indigo-600 rounded-lg hover:bg-neutral-50 transition-colors"
                >
                  <span>Categories</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isCategoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-2 w-48 rounded-xl bg-white border border-neutral-100 shadow-xl py-1 z-50 overflow-hidden"
                    >
                      {CATEGORIES.map(category => (
                        <button
                          key={category.slug}
                          onClick={() => {
                            setIsCategoryOpen(false);
                            navigate(`/product/${category.id}`);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm text-neutral-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors capitalize font-medium"
                        >
                          {category.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/product/5" className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-indigo-600 rounded-lg hover:bg-neutral-50 transition-colors">
                New Arrivals
              </Link>
              <Link to="/product/19" className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-indigo-600 rounded-lg hover:bg-neutral-50 transition-colors">
                Hot Deals
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-4 relative hidden sm:block" ref={searchRef}>
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full pl-10 pr-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-full focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                />
                <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-neutral-400" />
              </form>

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {isSearchFocused && (searchQuery.trim().length >= 2 || searchLoading) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 right-0 mt-2 rounded-2xl bg-white border border-neutral-100 shadow-2xl overflow-hidden z-50 p-1"
                  >
                    {searchLoading ? (
                      <div className="px-4 py-3 text-sm text-neutral-500 flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>Searching...</span>
                      </div>
                    ) : suggestions.length > 0 ? (
                      suggestions.map(product => (
                        <button
                          key={product.id}
                          onClick={() => handleSuggestionClick(product.id)}
                          className="w-full text-left px-4 py-3 hover:bg-neutral-50 flex items-center gap-3 transition-colors rounded-xl"
                        >
                          <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="w-10 h-10 object-cover rounded-lg bg-neutral-100 border border-neutral-100 flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-neutral-800 truncate">{product.title}</p>
                            <p className="text-xs text-neutral-400 capitalize">{product.brand || 'Store'} • {product.category}</p>
                          </div>
                          <div className="text-sm font-semibold text-neutral-900">₹{product.price.toLocaleString('en-IN')}</div>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-3 text-sm text-neutral-500">
                        No products found for "{searchQuery}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions Panel */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Search Toggle (Mobile) */}
              <button className="p-2 text-neutral-600 hover:text-indigo-600 rounded-full hover:bg-neutral-50 sm:hidden">
                <Search className="w-5 h-5" />
              </button>

              {/* Cart Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-neutral-600 hover:text-indigo-600 rounded-full hover:bg-neutral-50 transition-colors"
                aria-label="Shopping Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xxs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Dropdown */}
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-2 text-neutral-600 hover:text-indigo-600 rounded-full hover:bg-neutral-50 transition-colors"
                  aria-label="User Account"
                >
                  <User className="w-5 h-5" />
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-neutral-100 shadow-xl py-2 z-50 p-2 overflow-hidden"
                    >
                      <div className="px-3 py-2 border-b border-neutral-100">
                        <p className="text-sm font-semibold text-neutral-800">Alexander Wright</p>
                        <p className="text-xs text-neutral-400 truncate">alexander@example.com</p>
                      </div>
                      <div className="mt-1">
                        <Link to="#" className="block px-3 py-2 text-sm text-neutral-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors">My Profile</Link>
                        <Link to="#" className="block px-3 py-2 text-sm text-neutral-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors">Orders History</Link>
                        <Link to="#" className="block px-3 py-2 text-sm text-neutral-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors">Wishlist</Link>
                        <hr className="my-1 border-neutral-100" />
                        <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors">Log Out</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-neutral-600 hover:text-indigo-600 rounded-full hover:bg-neutral-50 md:hidden"
                aria-label="Open Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-200 bg-white"
            >
              <div className="px-4 py-3 space-y-1">
                <p className="px-3 py-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Categories</p>
                {CATEGORIES.map(category => (
                  <button
                    key={category.slug}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate(`/product/${category.id}`);
                    }}
                    className="w-full text-left block px-3 py-2 rounded-xl text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-indigo-600 capitalize transition-colors"
                  >
                    {category.name}
                  </button>
                ))}
                <hr className="border-neutral-100 my-2" />
                <Link to="/product/5" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-indigo-600 transition-colors">New Arrivals</Link>
                <Link to="/product/19" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-xl text-base font-medium text-neutral-700 hover:bg-neutral-50 hover:text-indigo-600 transition-colors">Hot Deals</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Slider Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-white z-50 shadow-2xl flex flex-col h-full"
            >
              <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="w-5 h-5 text-indigo-600" />
                  <h2 className="text-lg font-bold text-neutral-900">Your Cart</h2>
                  <span className="bg-neutral-100 text-neutral-700 text-xs px-2 py-0.5 rounded-full font-semibold">{cartCount} items</span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items Area */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6">
                    <div className="w-16 h-16 rounded-full bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-4 text-neutral-400">
                      <ShoppingCart className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-neutral-800 text-base mb-1">Your cart is empty</h3>
                    <p className="text-sm text-neutral-400 max-w-xs mb-6">Looks like you haven't added anything to your cart yet.</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition-all shadow-md shadow-indigo-100 hover:shadow-indigo-200"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 p-3 border border-neutral-100 rounded-2xl hover:border-neutral-200 transition-colors">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-xl bg-neutral-50 border border-neutral-100 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-sm font-semibold text-neutral-800 truncate">{item.title}</h4>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-neutral-400 hover:text-red-500 p-1 rounded-md transition-colors flex-shrink-0"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-neutral-400 capitalize">{item.brand || 'Store'}</p>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-neutral-200 rounded-lg bg-neutral-50">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 text-neutral-500 hover:text-neutral-700"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 text-sm font-medium text-neutral-800 w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-neutral-500 hover:text-neutral-700"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-neutral-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Checkout Summary */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-neutral-100 bg-neutral-50/50 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm text-neutral-500">
                      <span>Subtotal</span>
                      <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm text-neutral-500">
                      <span>Shipping</span>
                      <span className="text-emerald-600 font-medium">Free</span>
                    </div>
                    <hr className="border-neutral-200/60 my-2" />
                    <div className="flex justify-between text-base font-bold text-neutral-900">
                      <span>Estimated Total</span>
                      <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <button
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-2xl font-semibold shadow-lg shadow-indigo-150/60 transition-all hover:-translate-y-0.5 active:translate-y-0"
                    onClick={() => alert('Proceeding to checkout mockup...')}
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-xxs text-neutral-400">Free shipping & 30-day hassle-free return policy applies.</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
