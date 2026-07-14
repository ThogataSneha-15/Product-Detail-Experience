import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';

export default function RelatedProducts({ products }) {
  if (!products || products.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
          You May Also Like
        </h3>
        <span className="text-xs sm:text-sm font-semibold text-indigo-600 flex items-center gap-1.5 cursor-pointer hover:underline">
          See all items <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map(item => {
          const rating = item.rating || 0;
          const discountPercent = item.discountPercentage || 0;
          const currentPrice = discountPercent > 0 
            ? Math.round(item.price * (1 - discountPercent / 100))
            : item.price;

          return (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group bg-white border border-neutral-100 rounded-3xl p-4 flex flex-col justify-between hover:shadow-xl hover:border-neutral-200/80 transition-all duration-350"
            >
              <div>
                {/* Product Image Frame */}
                <div className="relative aspect-square w-full bg-neutral-50/50 rounded-2xl flex items-center justify-center p-4 overflow-hidden mb-4 border border-neutral-100/30">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-108 pointer-events-none"
                  />
                  {discountPercent > 0 && (
                    <span className="absolute top-2 left-2 bg-red-50 text-red-650 text-xxs font-bold px-2 py-0.5 rounded-full border border-red-150/30">
                      -{discountPercent.toFixed(0)}%
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <span className="text-xxs text-neutral-400 capitalize font-medium">{item.brand || 'Luxury Store'}</span>
                  <h4 className="text-sm font-semibold text-neutral-800 line-clamp-1 group-hover:text-indigo-650 transition-colors">
                    {item.title}
                  </h4>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-xxs font-bold text-neutral-700">{rating.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline justify-between mt-4 gap-2 flex-wrap">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm sm:text-base font-bold text-neutral-900">₹{currentPrice.toLocaleString('en-IN')}</span>
                  {discountPercent > 0 && (
                    <span className="text-xxs text-neutral-400 line-through">₹{item.price.toLocaleString('en-IN')}</span>
                  )}
                </div>
                
                <span className="text-xxs text-neutral-400 bg-neutral-50 border border-neutral-100 group-hover:bg-indigo-50 group-hover:text-indigo-650 group-hover:border-indigo-100/55 px-2 py-1 rounded-lg transition-colors font-medium">
                  View Detail
                </span>
              </div>

            </Link>
          );
        })}
      </div>
    </div>
  );
}
