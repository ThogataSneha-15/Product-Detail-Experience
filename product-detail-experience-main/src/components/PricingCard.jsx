import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Zap, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PricingCard({ product, currentPrice, originalPrice, discountPercentage }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    alert(`Mock checkout for: ${quantity} x ${product.title} at ₹${(currentPrice * quantity).toLocaleString('en-IN')} total!`);
  };

  const hasDiscount = discountPercentage > 0;

  return (
    <div className="bg-white border border-neutral-100/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      
      {/* Price section */}
      <div className="space-y-1">
        <span className="text-xs font-bold text-neutral-450 uppercase tracking-wider">Price</span>
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-3xl sm:text-4xl font-extrabold text-neutral-900 font-display">
            ₹{currentPrice.toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <>
              <span className="text-base sm:text-lg text-neutral-400 line-through font-medium">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-bold text-red-650 bg-red-50 border border-red-150/40 px-2.5 py-1 rounded-full">
                {discountPercentage.toFixed(0)}% OFF
              </span>
            </>
          )}
        </div>
      </div>

      <hr className="border-neutral-100" />

      {/* Quantity Selector */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-sm font-semibold text-neutral-800">Quantity</span>
          <p className="text-xxs text-neutral-400 mt-0.5">Select order amount</p>
        </div>
        
        <div className="flex items-center">
          <button
            onClick={decrementQty}
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            className="w-10 h-10 border border-indigo-200 rounded-l-xl bg-indigo-50/40 hover:bg-indigo-100/60 disabled:opacity-40 disabled:hover:bg-indigo-50/40 text-indigo-600 flex items-center justify-center transition-all cursor-pointer select-none"
          >
            <Minus className="w-4 h-4 stroke-[3] flex-shrink-0 text-indigo-600" />
          </button>
          
          <div className="w-12 h-10 border-y border-indigo-200 bg-white text-neutral-800 flex items-center justify-center font-bold text-sm select-none">
            {quantity}
          </div>
          
          <button
            onClick={incrementQty}
            aria-label="Increase quantity"
            className="w-10 h-10 border border-indigo-200 rounded-r-xl bg-indigo-50/40 hover:bg-indigo-100/60 text-indigo-600 flex items-center justify-center transition-all cursor-pointer select-none"
          >
            <Plus className="w-4 h-4 stroke-[3] flex-shrink-0 text-indigo-600" />
          </button>
        </div>
      </div>

      {/* Actions CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={handleAddToCart}
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-550 hover:bg-indigo-650 text-white py-3.5 px-6 rounded-2xl font-bold shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200 transition-all cursor-pointer active:scale-98"
        >
          <ShoppingCart className="w-4.5 h-4.5" />
          <span>Add to Cart</span>
        </button>

        <button
          onClick={handleBuyNow}
          className="flex-1 flex items-center justify-center gap-2 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-800 py-3.5 px-6 rounded-2xl font-bold transition-all cursor-pointer active:scale-98"
        >
          <Zap className="w-4.5 h-4.5 text-amber-500 fill-amber-500" />
          <span>Buy Now</span>
        </button>
      </div>

    </div>
  );
}
