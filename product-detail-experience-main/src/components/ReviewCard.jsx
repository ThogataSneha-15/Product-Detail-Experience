import { Star, User } from 'lucide-react';

export default function ReviewCard({ reviews, overallRating }) {
  const reviewCount = reviews ? reviews.length : 0;

  // Render individual star rating icons
  const renderStars = (count) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <Star
        key={idx}
        className={`w-3.5 h-3.5 ${
          idx < count ? 'fill-amber-400 text-amber-400' : 'text-neutral-200'
        }`}
      />
    ));
  };

  // Format iso date string to readable format
  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  // Calculate review percentages for the bar chart summary based on reviews array
  const ratingDistribution = [0, 0, 0, 0, 0]; // Index 0 represents 5 stars, index 4 represents 1 star
  if (reviewCount > 0) {
    reviews.forEach(rev => {
      const starRating = Math.round(rev.rating);
      if (starRating >= 1 && starRating <= 5) {
        ratingDistribution[5 - starRating]++;
      }
    });
  } else {
    // Mock distribution if reviews array is empty but overallRating exists
    const roundedRating = Math.round(overallRating || 5);
    ratingDistribution[5 - roundedRating] = 1;
  }

  const totalVotes = reviewCount || 1;

  return (
    <div className="space-y-8" id="reviews-anchor">
      {/* Section Title */}
      <div className="flex items-baseline justify-between border-b border-neutral-100 pb-4">
        <h3 className="font-display text-xl font-bold text-neutral-900">Customer Reviews</h3>
        <span className="text-sm font-semibold text-neutral-400">{reviewCount} verified reviews</span>
      </div>

      {/* Ratings Summary Split Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-neutral-50/50 p-6 rounded-2xl border border-neutral-100/60">
        
        {/* Large Score left side */}
        <div className="md:col-span-4 text-center md:border-r md:border-neutral-200/80 md:pr-8 py-2 space-y-2">
          <div className="text-5xl font-extrabold text-neutral-900 font-display">
            {(overallRating || 0).toFixed(2)}
          </div>
          
          <div className="flex items-center justify-center gap-1">
            {renderStars(Math.round(overallRating || 0))}
          </div>

          <p className="text-xs text-neutral-400">Average Store Rating</p>
        </div>

        {/* Rating Breakdown right side */}
        <div className="md:col-span-8 space-y-2">
          {ratingDistribution.map((votes, idx) => {
            const stars = 5 - idx;
            const percentage = (votes / totalVotes) * 100;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs text-neutral-500">
                <span className="w-10 font-medium text-right flex items-center justify-end gap-1">
                  {stars} <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </span>
                
                {/* Visual Progress Bar */}
                <div className="flex-1 h-2 bg-neutral-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                <span className="w-8 text-neutral-400 font-medium">{votes}</span>
              </div>
            );
          })}
        </div>

      </div>

      {/* Reviews Cards List */}
      <div className="space-y-6">
        {reviewCount === 0 ? (
          <div className="text-center py-6 text-neutral-500 text-sm">
            No reviews have been written for this product yet.
          </div>
        ) : (
          reviews.map((rev, index) => (
            <div 
              key={index} 
              className="p-5 border border-neutral-100 rounded-2xl space-y-3 hover:border-neutral-200 transition-colors"
            >
              {/* Header: User avatar, name, stars, date */}
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  {/* User Avatar Circle */}
                  <div className="w-9 h-9 rounded-full bg-indigo-50 border border-indigo-100/50 flex items-center justify-center font-bold text-indigo-650 text-sm uppercase">
                    {(rev.reviewerName || 'U')[0]}
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-neutral-800">{rev.reviewerName || 'Anonymous'}</h5>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className="flex items-center">
                        {renderStars(rev.rating)}
                      </div>
                    </div>
                  </div>
                </div>
                
                <span className="text-xs text-neutral-400">{formatDate(rev.date)}</span>
              </div>

              {/* Comment text */}
              <p className="text-sm text-neutral-600 leading-relaxed pl-12">
                {rev.comment}
              </p>

            </div>
          ))
        )}
      </div>

    </div>
  );
}
