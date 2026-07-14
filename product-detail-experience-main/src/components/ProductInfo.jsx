import { Star, StarHalf, ShieldAlert } from 'lucide-react';

export default function ProductInfo({ product }) {
  const rating = product.rating || 0;
  const reviewCount = product.reviews ? product.reviews.length : 0;
  
  // Custom Star renderer
  const renderStars = (ratingVal) => {
    const stars = [];
    const fullStars = Math.floor(ratingVal);
    const hasHalfStar = ratingVal % 1 >= 0.25 && ratingVal % 1 < 0.75;
    const extraFullStar = ratingVal % 1 >= 0.75;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars + (extraFullStar ? 1 : 0)) {
        stars.push(<Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarHalf key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-neutral-300" />);
      }
    }
    return stars;
  };

  // Stock status styling
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="bg-white border border-neutral-100/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      
      {/* Category and Stock Badge */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-bold text-indigo-650 bg-indigo-50/50 uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-100/40">
          {product.category}
        </span>
        
        {isOutOfStock ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-red-650 bg-red-50 px-3 py-1 rounded-full border border-red-100/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            Out of Stock
          </span>
        ) : isLowStock ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-650 bg-amber-50 px-3 py-1 rounded-full border border-amber-100/30 animate-pulse">
            Only {product.stock} left!
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-650 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/30">
            In Stock
          </span>
        )}
      </div>

      {/* Brand & Name */}
      <div className="space-y-1.5">
        <p className="text-sm font-medium text-neutral-400 capitalize">{product.brand || 'Luxury Essentials'}</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-none">
          {product.title}
        </h1>
      </div>

      {/* Ratings and Reviews */}
      <div className="flex items-center space-x-3 text-sm">
        <div className="flex items-center space-x-1" aria-label={`Rating: ${rating} out of 5 stars`}>
          {renderStars(rating)}
        </div>
        <span className="font-bold text-neutral-800">{rating.toFixed(2)}</span>
        <span className="text-neutral-300">|</span>
        <button
          onClick={() => {
            const el = document.getElementById('reviews-anchor');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-neutral-500 hover:text-indigo-600 font-medium underline underline-offset-4 transition-colors cursor-pointer"
        >
          {reviewCount} {reviewCount === 1 ? 'Review' : 'Reviews'}
        </button>
      </div>

      <hr className="border-neutral-100" />

      {/* Description */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">About This Product</h2>
        <p className="text-sm text-neutral-600 leading-relaxed">
          {product.description}
        </p>
      </div>

    </div>
  );
}
